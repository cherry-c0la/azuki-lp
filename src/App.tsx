import React from 'react';
import './App.css';
import advisorBadge from './images/zaimu-nintei-advisor.png';
import portrait from './images/yamamoto-naoki.jpg';

const services = [
  {
    title: <>財務コンサルティング</>,
    text: '資金繰りの悩み、どんぶり勘定から脱却しませんか？キャッシュフローの改善、経営の「見える化」を徹底サポート。さらに金融機関の格付けアップに向けた取り組みを伴走支援し、盤石な経営基盤を築きます。',
  },
  {
    title: <>保険・金融商品による<wbr />リスクマネジメント</>,
    text: '役員退職金準備や事業承継、節税対策まで、法人・個人事業主様のあらゆるニーズに対応。オペレーティングリース等を活用した税負担の繰り延べなど、貴社の状況に最適なプランをご提案します。',
  },
  {
    title: <>税制優遇・<wbr />補助金活用サポート</>,
    text: '「経営力向上計画」による税制優遇はもちろん、複雑で手間のかかる各種補助金の申請も強力にサポートします。貴社が活用できる制度を見つけ出し、採択の可能性を高める事業計画の策定から申請まで、一貫してご支援することで、新たな投資や事業展開を後押しします。',
  },
  {
    title: <>ワンストップ<wbr />専門家ネットワーク</>,
    text: '税理士はもちろん、弁護士、司法書士、社会保険労務士など、各分野の専門家と緊密に連携。あらゆる経営課題に対して、ワンストップで最適なソリューションを提供できる体制を整えています。',
  },
  {
    title: <>コミュニティ運営<wbr /><span className="nowrap">「大人の寺子屋」</span></>,
    text: '大人のための学びの場「大人の寺子屋」を運営しています。財務・税務はもちろん、アート、投資、AIなど、毎回さまざまなテーマを取り上げ、参加者同士で楽しく学び合います。業種や立場を越えた仲間との出会いが、新しい視点やビジネスのきっかけを生み出します。',
  },
];

const SectionHeading: React.FC<{ en: string; children: React.ReactNode }> = ({ en, children }) => (
  <div className="section-heading">
    <p className="section-en">{en}</p>
    <h2>{children}</h2>
  </div>
);

const App: React.FC = () => {
  return (
    <div className="App">
      <header className="App-header">
        <div className="container">
          <h1>
            <a href="#top">株式会社AZUKI<wbr />総合コンサルティング</a>
          </h1>
          <nav>
            <a href="#services">事業内容</a>
            <a href="#profile">代表メッセージ</a>
            <a href="#company">会社概要</a>
            <a href="#contact" className="nav-contact">お問い合わせ</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container">
            <h2>税理士の視点で、<wbr />その先へ。</h2>
            <p className="subtitle">財務コンサルティングで<wbr />『潰れない会社』を創る。</p>
            <p className="hero-lead">
              私たちは、税務の専門家としての知見を活かし、貴社の財務基盤を強化し、持続的な成長をサポートするコンサルティングファームです。キャッシュフローの改善から、未来を見据えた資産形成まで、経営のあらゆる課題に寄り添い、共に解決策を見つけ出します。
            </p>
            <div className="hero-actions">
              <a href="#contact" className="cta-button">ご相談・お問い合わせ</a>
              <a href="#services" className="ghost-button">事業内容を見る</a>
            </div>
          </div>
        </section>

        <section id="services" className="services">
          <div className="container">
            <SectionHeading en="Service">未来を切り拓く、<wbr />5つのソリューション</SectionHeading>
            <div className="service-grid">
              {services.map((s, i) => (
                <div className="service-item" key={i}>
                  <p className="service-no">{String(i + 1).padStart(2, '0')}</p>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="profile" className="profile">
          <div className="container">
            <SectionHeading en="Message">代表メッセージ</SectionHeading>
            <div className="message">
              <div className="message-photo">
                <img
                  src={portrait}
                  alt="代表取締役 税理士 山本尚輝"
                  className="profile-photo"
                />
              </div>
              <div className="message-body">
                {/* キャッチと本文は仮。本人の言葉に差し替える */}
                <p className="message-catch">
                  経営者の一番身近な<wbr />相談相手でありたい。
                </p>
                <p>
                  中小企業の経営者の皆さまが、お金の不安なく本業に打ち込める環境をつくりたい。そんな思いから、AZUKI総合コンサルティングを立ち上げました。
                </p>
                <p>
                  財務認定アドバイザーとして、決算書の読み解きから資金繰りの改善、金融機関との関係づくりまで、経営者の一番身近な相談相手として伴走します。
                </p>
                <div className="message-sign">
                  <p className="message-sign-company">株式会社AZUKI総合コンサルティング</p>
                  <p className="message-sign-role">代表取締役</p>
                  <p className="message-sign-name">山本 尚輝</p>
                </div>
              </div>
            </div>

            <div className="profile-card">
              <div className="profile-visual">
                <img
                  src={advisorBadge}
                  alt="経営革新等支援機関推進協議会 財務認定アドバイザー 認定マーク"
                  className="profile-badge"
                />
              </div>
              <div className="profile-body">
                <p className="profile-label">Profile</p>
                <p className="profile-name">山本 尚輝<span>Naoki Yamamoto</span></p>
                <ul className="profile-qualifications">
                  <li>税理士</li>
                  <li>財務認定アドバイザー<span>（経営革新等支援機関推進協議会）</span></li>
                  <li>ビジネスコミュニケーション心理士</li>
                </ul>
                <dl className="profile-history">
                  <dt>所属</dt>
                  <dd>株式会社AZUKI総合コンサルティング 代表取締役<br />山本税務会計事務所 所長</dd>
                  <dt>出身</dt>
                  <dd>大阪府</dd>
                  <dt>平成30年</dt>
                  <dd>税理士登録</dd>
                  <dt>&nbsp;</dt>
                  <dd>近畿税理士会 門真支部 租税教育推進委員会 委員長として、門真市・守口市・大東市・四條畷市の小・中学校を中心に租税教室を実施</dd>
                  <dt>令和6年</dt>
                  <dd>株式会社AZUKI総合コンサルティング設立</dd>
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section id="seminars" className="seminars">
          <div className="container">
            <SectionHeading en="Seminar">セミナー・<wbr />講演実績</SectionHeading>
            <ul className="seminar-list">
              <li>
                <p className="seminar-date">2026年11月11日</p>
                <div>
                  <p className="seminar-title">自社株評価と相続税セミナー<span>（法人代表者向け）</span></p>
                  <p className="seminar-host">主催：京都信用金庫 × 積水ハウス株式会社</p>
                </div>
              </li>
              <li>
                <p className="seminar-date">2026年1月〜11月</p>
                <div>
                  <p className="seminar-title">オンライン税務相談会<span>（全5回）</span></p>
                  <p className="seminar-host">主催：東急不動産 BRANZコンシェルジュ</p>
                  <p className="seminar-host">開催日：1月17日・3月22日・6月8日・8月30日・11月1日</p>
                </div>
              </li>
              <li>
                <p className="seminar-date">2025年2月1日<br />2026年2月8日</p>
                <div>
                  <p className="seminar-title">住宅ローン控除 確定申告お手続きセミナー<span>（2年連続）</span></p>
                  <p className="seminar-host">主催：東急不動産（心斎橋会場・オンライン）</p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section id="company" className="company-profile">
          <div className="container">
            <SectionHeading en="Company">会社概要</SectionHeading>
            <table>
              <tbody>
                <tr>
                  <th>会社名</th>
                  <td>株式会社AZUKI総合コンサルティング</td>
                </tr>
                <tr>
                  <th>所在地</th>
                  <td>大阪府門真市柳町11番23号　アウローラ102号室</td>
                </tr>
                <tr>
                  <th>設立</th>
                  <td>令和6年5月28日</td>
                </tr>
                <tr>
                  <th>代表者</th>
                  <td>山本尚輝</td>
                </tr>
                <tr>
                  <th>資本金</th>
                  <td>800万円</td>
                </tr>
                <tr>
                  <th>事業内容</th>
                  <td>財務コンサルティング、保険代理店業務、税制優遇・補助金活用支援、専門家ネットワークによる経営支援、コミュニティ運営（大人の寺子屋）</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="container">
            <SectionHeading en="Contact">お問い合わせ</SectionHeading>
            <p>ご相談、サービスに関するご質問など、お気軽にお問い合わせください。</p>
            {/* 実際のフォームは後工程で実装します */}
            <a href="mailto:azuki-consulting@ncs.jp.net" className="cta-button">メールでのお問い合わせ</a>
          </div>
        </section>
      </main>

      <footer className="App-footer">
        <div className="container">
          <p className="footer-name">株式会社AZUKI総合コンサルティング</p>
          <p className="footer-address">大阪府門真市柳町11番23号　アウローラ102号室</p>
          <nav className="footer-nav">
            <a href="#services">事業内容</a>
            <a href="#profile">代表メッセージ</a>
            <a href="#seminars">セミナー実績</a>
            <a href="#company">会社概要</a>
            <a href="#contact">お問い合わせ</a>
          </nav>
          <p className="footer-copy">&copy; 2024–{new Date().getFullYear()} 株式会社AZUKI総合コンサルティング. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
