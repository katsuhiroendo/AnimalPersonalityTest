import React, { useState } from 'react';

interface ProfileViewProps {
  initialName: string;
  onSubmit: (name: string) => void;
  onBack: () => void;
}

/** はじめの質問：お名前（ニックネーム・任意） */
export const ProfileView: React.FC<ProfileViewProps> = ({ initialName, onSubmit, onBack }) => {
  const [name, setName] = useState(initialName);
  return (
    <section className="screen" aria-labelledby="profile-title">
      <form
        className="question"
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(name.trim().slice(0, 16));
        }}
      >
        <p className="scene-layer">はじめの質問</p>
        <h1 id="profile-title" className="scene-title">
          お名前をおしえてください
        </h1>
        <p className="story">
          結果のカードに添える、あなたの呼び名です。
          <br />
          ニックネームでも、空欄のままでもかまいません。
        </p>
        <div className="nick">
          <label htmlFor="nickname" className="visually-hidden">
            お名前（ニックネーム）
          </label>
          <input
            id="nickname"
            className="text-input"
            value={name}
            maxLength={16}
            autoComplete="nickname"
            placeholder="ニックネーム"
            onChange={(e) => setName(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            次へ
          </button>
        </div>
        <button type="button" className="btn btn-ghost p-back btn-sm" onClick={onBack}>
          もどる
        </button>
      </form>
    </section>
  );
};
