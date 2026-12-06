import React, { useEffect, useRef, useState } from 'react';
import { Copy, Download, Share2, X } from 'lucide-react';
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
    onToast('高解像度シェアカード（PNG）を保存しました。');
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
      className="share-dialog"
      aria-labelledby="share-dialog-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
    >
      <div className="dialog-inner">
        <div className="dialog-header">
          <h1 id="share-dialog-title" className="dialog-title">
            {mode === 'result' ? 'SNSシェア用 標本カード' : 'ふたりの相性シェアカード'}
          </h1>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => dialogRef.current?.close()}
            aria-label="モーダルを閉じる"
            style={{ padding: '6px 10px' }}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {mode === 'result' && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 16 }}>
            <div className="format-tabs" role="tablist" aria-label="カード比率の切替">
              <button
                type="button"
                role="tab"
                aria-selected={format === 'post'}
                className={`format-tab ${format === 'post' ? 'is-active' : ''}`}
                onClick={() => setFormat('post')}
              >
                SNSカード（4:5）
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={format === 'story'}
                className={`format-tab ${format === 'story' ? 'is-active' : ''}`}
                onClick={() => setFormat('story')}
              >
                ストーリー縦長（9:16）
              </button>
            </div>
          </div>
        )}

        <div className="card-preview-stage">
          {isRendering || !dataUrl ? (
            <p style={{ color: 'var(--ink-secondary)', margin: 0 }}>高精細カードを仕立てています…</p>
          ) : (
            <img
              src={dataUrl}
              alt="生成されたSNSシェア用ボタニカル標本カード"
              className="card-preview-img"
            />
          )}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
          <button
            type="button"
            className="btn-primary"
            disabled={!dataUrl || isRendering}
            onClick={handleDownload}
            autoFocus
          >
            <Download size={17} aria-hidden="true" />
            <span>画像を保存（PNG）</span>
          </button>

          <button
            type="button"
            className="btn-gold"
            disabled={!dataUrl || isRendering}
            onClick={handleNativeShare}
          >
            <Share2 size={17} aria-hidden="true" />
            <span>SNSでシェア</span>
          </button>

          <button type="button" className="btn-secondary" onClick={handleCopyUrl}>
            <Copy size={16} aria-hidden="true" />
            <span>結果URLをコピー</span>
          </button>
        </div>
      </div>
    </dialog>
  );
};
