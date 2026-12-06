import React, { useEffect, useRef, useState } from 'react';
import {
  renderCompatibilityShareCard,
  renderResultShareCard,
  type ShareCardFormat,
} from '../engine/shareCardCanvas';
import type { CompatibilityReport, DiagnosisResult } from '../types/personality';

interface ShareCardModalProps {
  open: boolean;
  mode: 'result' | 'compatibility';
  result?: DiagnosisResult;
  compatibility?: CompatibilityReport;
  shareUrl: string;
  onClose: () => void;
  onToast: (message: string) => void;
}

export const ShareCardModal: React.FC<ShareCardModalProps> = ({
  open,
  mode,
  result,
  compatibility,
  shareUrl,
  onClose,
  onToast,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [format, setFormat] = useState<ShareCardFormat>('post');
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [isRendering, setIsRendering] = useState(false);

  // Sync React `open` prop with native `<dialog>` top-layer showModal()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Safari fallback for `closedby="any"` light-dismiss via pointer coordinates
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) {
        dialog.close();
      }
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  // Generate high-DPI botanical PNG whenever opened or format changes
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setIsRendering(true);

    const run = async () => {
      try {
        let url: string | null = null;
        if (mode === 'result' && result) {
          url = await renderResultShareCard(result, format);
        } else if (mode === 'compatibility' && compatibility) {
          url = await renderCompatibilityShareCard(compatibility);
        }
        if (!cancelled) setDataUrl(url);
      } catch {
        if (!cancelled) onToast('カード画像の生成に失敗しました。もう一度お試しください。');
      } finally {
        if (!cancelled) setIsRendering(false);
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [open, mode, result, compatibility, format, onToast]);

  const fileName =
    mode === 'result' && result
      ? `anima-flora-${result.animal.id}-${format}.png`
      : compatibility
        ? `anima-flora-pair-${compatibility.animalA.id}-${compatibility.animalB.id}.png`
        : 'anima-flora-card.png';

  const handleDownload = () => {
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    onToast('カード画像を保存しました。');
  };

  const handleNativeShare = async () => {
    const shareTitle =
      mode === 'result' && result
        ? `私は99種の中の「${result.animal.name}（共鳴度${result.matchPercent}%）」でした｜森の標本室 ANIMA FLORA`
        : compatibility
          ? `${compatibility.animalA.name} × ${compatibility.animalB.name} の相性は ${compatibility.score}%！`
          : '森の標本室 ANIMA FLORA';

    const shareText =
      mode === 'result' && result
        ? `${result.animal.epithet}「${result.animal.name}」— ${result.animal.catchphrase}`
        : compatibility
          ? `【${compatibility.rank}】${compatibility.pairTitle}`
          : '';

    try {
      if (navigator.share) {
        if (dataUrl && navigator.canShare) {
          const blob = await (await fetch(dataUrl)).blob();
          const file = new File([blob], fileName, { type: 'image/png' });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({ title: shareTitle, text: shareText, url: shareUrl, files: [file] });
            return;
          }
        }
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
    }

    try {
      await navigator.clipboard.writeText(`${shareTitle}\n${shareUrl}`);
      onToast('共有テキストとURLをコピーしました。');
    } catch {
      onToast('画像を保存してSNSへシェアしてください。');
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      onToast('結果URLをクリップボードにコピーしました。');
    } catch {
      onToast('URLのコピーに失敗しました。ブラウザのアドレスバーからコピーしてください。');
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="share-dialog-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
    >
      <div className="modal-body">
        <h1 id="share-dialog-title" className="modal-title">
          {mode === 'result' ? '標本カード' : 'ふたりの相性カード'}
        </h1>

        {mode === 'result' && (
          <div className="seg-row small" role="group" aria-label="カードの比率" style={{ marginBottom: 12 }}>
            <button type="button" aria-pressed={format === 'post'} onClick={() => setFormat('post')}>
              投稿用 4:5
            </button>
            <button type="button" aria-pressed={format === 'story'} onClick={() => setFormat('story')}>
              ストーリー 9:16
            </button>
          </div>
        )}

        <div className="modal-preview">
          {isRendering || !dataUrl ? (
            <p className="modal-note">カードを仕立てています…</p>
          ) : (
            <img src={dataUrl} alt="保存用の結果カード" />
          )}
        </div>
        <p className="modal-note">スマートフォンは画像を長押しで保存できます</p>

        <div className="modal-actions">
          <button type="button" className="btn btn-primary btn-sm" disabled={!dataUrl || isRendering} onClick={handleDownload}>
            画像を保存
          </button>
          <button type="button" className="btn btn-ghost btn-sm" disabled={!dataUrl || isRendering} onClick={handleNativeShare}>
            シェアする
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={handleCopyUrl}>
            URLをコピー
          </button>
        </div>
        <button
          type="button"
          className="intro-last"
          style={{ marginTop: 14 }}
          onClick={() => dialogRef.current?.close()}
        >
          閉じる
        </button>
      </div>
    </dialog>
  );
};
