import React from 'react';
import './App.css';
import advisorBadge from './images/zaimu-nintei-advisor.png';
import portrait from './images/yamamoto-naoki.jpg';

const App: React.FC = () => {
  return (
    <div className="App">
      <header className="App-header">
        <div className="container">
          <h1>株式会社AZUKI<wbr />総合コンサルティング</h1>
          <nav>
            <a href="#services">事業内容</a>
            <a href="#profile">代表紹介</a>
            <a href="#company">会社概要</a>
            <a href="#contact">お問い合わせ</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <h2>税理士の視点で、その先へ。</h2>
            <p className="subtitle">財務コンサルティングで<wbr />『潰れない会社』を創る。</p>
            <p>
              私たちは、税務の専門家としての知見を活かし、貴社の財務基盤を強化し、持続的な成長をサポートするコンサルティングファームです。キャッシュフローの改善から、未来を見据えた資産形成まで、経営のあらゆる課題に寄り添い、共に解決策を見つけ出します。
            </p>
          </div>
        </section>

        <section id="services" className="services">
          <div className="container">
            <h2>未来を切り拓く、<wbr />5つのソリューション</h2>
            <div className="service-grid">
              <div className="service-item">
                <h3>財務コンサルティング</h3>
                <p>資金繰りの悩み、どんぶり勘定から脱却しませんか？キャッシュフローの改善、経営の「見える化」を徹底サポート。さらに金融機関の格付けアップに向けた取り組みを伴走支援し、盤石な経営基盤を築きます。</p>
              </div>
              <div className="service-item">
                <h3>保険・金融商品による<wbr />リスクマネジメント</h3>
                <p>役員退職金準備や事業承継、節税対策まで、法人・個人事業主様のあらゆるニーズに対応。オペレーティングリース等を活用した税負担の繰り延べなど、貴社の状況に最適なプランをご提案します。</p>
              </div>
              <div className="service-item">
                <h3>税制優遇・<wbr />補助金活用サポート</h3>
                <p>「経営力向上計画」による税制優遇はもちろん、複雑で手間のかかる各種補助金の申請も強力にサポートします。貴社が活用できる制度を見つけ出し、採択の可能性を高める事業計画の策定から申請まで、一貫してご支援することで、新たな投資や事業展開を後押しします。</p>
              </div>
              <div className="service-item">
                <h3>ワンストップ<wbr />専門家ネットワーク</h3>
                <p>税理士はもちろん、弁護士、司法書士、社会保険労務士など、各分野の専門家と緊密に連携。あらゆる経営課題に対して、ワンストップで最適なソリューションを提供できる体制を整えています。</p>
              </div>
              <div className="service-item">
                <h3>コミュニティ運営<wbr />「大人の寺子屋」</h3>
                <p>大人のための学びの場「大人の寺子屋」を運営しています。財務・税務はもちろん、アート、投資、AIなど、毎回さまざまなテーマを取り上げ、参加者同士で楽しく学び合います。業種や立場を越えた仲間との出会いが、新しい視点やビジネスのきっかけを生み出します。</p>
              </div>
            </div>
          </div>
        </section>

        <section id="profile" className="profile">
          <div className="container">
            <h2>代表紹介</h2>
            <div className="profile-card">
              <div className="profile-visual">
                <div className="profile-photo-frame">
                  <img
                    src={portrait}
                    alt="代表取締役 税理士 山本尚輝"
                    className="profile-photo"
                  />
                </div>
                <img
                  src={advisorBadge}
                  alt="経営革新等支援機関推進協議会 財務認定アドバイザー 認定マーク"
                  className="profile-badge"
                />
              </div>
              <div className="profile-body">
                <p className="profile-role">代表取締役</p>
                <p className="profile-name">山本 尚輝</p>
                <ul className="profile-qualifications">
                  <li>税理士</li>
                  <li>財務認定アドバイザー<span>（経営革新等支援機関推進協議会）</span></li>
                  <li>ビジネスコミュニケーション心理士</li>
                </ul>
                <p className="profile-message">
                  中小企業の経営者の皆さまが、お金の不安なく本業に打ち込める環境をつくりたい。そんな思いから、AZUKI総合コンサルティングを立ち上げました。財務認定アドバイザーとして、決算書の読み解きから資金繰りの改善、金融機関との関係づくりまで、経営者の一番身近な相談相手として伴走します。
                </p>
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
            <h2>セミナー・<wbr />講演実績</h2>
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
            </ul>          </div>
        </section>

        <section id="company" className="company-profile">
          <div className="container">
            <h2>会社概要</h2>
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
            <h2>お問い合わせ</h2>
            <p>ご相談、サービスに関するご質問など、お気軽にお問い合わせください。</p>
            {/* 実際のフォームは後工程で実装します */}
            <a href="mailto:azuki-consulting@ncs.jp.net" className="cta-button">メールでのお問い合わせ</a>
          </div>
        </section>
      </main>

      <footer className="App-footer">
        <div className="container">
          <p>&copy; 2024–{new Date().getFullYear()} 株式会社AZUKI総合コンサルティング. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;