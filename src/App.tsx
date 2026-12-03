import React from 'react';
import './App.css';
import advisorBadge from './images/zaimu-nintei-advisor.png';
import portrait from './images/yamamoto-naoki.jpg';

// 社名は「株式会社AZUKI」と「総合コンサルティング」の間でだけ改行させる
const CompanyName: React.FC = () => (
  <span className="co-name">株式会社AZUKI<wbr />総合コンサルティング</span>
);

const services = [
  {
    title: <>財務コンサルティング</>,
    catch: <>数字を読み解き、<wbr />経営を変える。</>,
    text: '売上を伸ばすだけでは、会社は強くなりません。粗利益で販売費及び一般管理費を賄い、借入金の返済を続けられる経営体質を目指します。キャッシュフローの改善、金融機関の格付け診断、経営計画の策定を通じて、経営課題を明確にします。そして、分析や提案だけで終わらせず、経営者が実際に行動し、変化を生み出すところまで伴走します。',
  },
  {
    title: <>保険・金融商品による<wbr />リスクマネジメント</>,
    catch: <>会社と経営者の<wbr />未来を守る。</>,
    text: '事業を継続するうえで、将来のリスクに備えることは欠かせません。役員退職金の準備、事業承継、資産形成、税負担の適正化など、企業の財務状況や将来の資金需要を踏まえた対策をご提案します。商品の販売ありきではなく、経営者と企業にとって必要な備えを一緒に考えます。',
  },
  {
    title: <>税制優遇・<wbr />補助金活用サポート</>,
    catch: <>制度を活かし、<wbr />企業の挑戦を後押しする。</>,
    text: '経営力向上計画や各種税制優遇、補助金など、企業が活用できる制度をご提案します。制度を利用すること自体を目的とせず、企業の成長戦略や投資計画に合わせて、資金面から新たな挑戦を支援します。',
  },
  {
    title: <>専門家・<wbr />経営者ネットワーク</>,
    catch: <>人と人をつなぎ、<wbr />新しい可能性を生み出す。</>,
    text: '税理士、弁護士、司法書士、社会保険労務士など、各分野の専門家と連携し、経営課題の解決を支援します。さらに、業種や企業の枠を越えて経営者同士をつなぎ、新たな取引や事業連携、ビジネスの創出を後押しします。人との出会いが、企業の未来を変えるきっかけになると考えています。',
  },
  {
    title: <>コミュニティ運営<wbr /><span className="nowrap">「大人の寺子屋」</span></>,
    catch: <>学び、出会い、<wbr />視野を広げる。</>,
    text: '「大人の寺子屋」は、大人が好奇心を持ち続け、互いに学び合うためのコミュニティです。財務・税務はもちろん、経営、アート、投資、AIなど、さまざまなテーマを通じて、新しい知識や価値観に触れる機会を提供します。業種や立場を越えた人との出会いから、新しい発想や挑戦、ビジネスが生まれる。そんな場所を目指します。',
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
            <p className="subtitle">
              <span className="subtitle-main">数字を変える。<wbr />そのために、<wbr />経営者の行動を変える。</span>
              <span className="subtitle-sub">財務コンサルティングで<wbr /><span className="nowrap">「潰れない会社」を創る。</span></span>
            </p>
            <div className="hero-lead">
              <p>
                私たちは、財務分析や経営計画の策定だけで終わるコンサルティング会社ではありません。経営者とともに考え、意思決定を支え、具体的な行動を促すことで、会社の未来を変えていきます。
              </p>
              <p>
                財務基盤の強化から、人と人をつなぐ新たなビジネスの創出まで。経営者の一番身近な相談相手として、企業の持続的な成長を支援します。
              </p>
            </div>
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
                  <p className="service-catch">{s.catch}</p>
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
                <p className="message-catch">
                  経営者の一番身近な<wbr />相談相手でありたい。
                </p>
                <p>税理士として多くの経営者と関わるなかで、今でも忘れられない経験があります。</p>
                <p>資金繰りが悪化し、融資支援など、できる限りの手を尽くしたものの、事業を守りきれなかったお客様。</p>
                <p>また、経営者の突然の病気によって、事業の継続を断念されたお客様。</p>
                <p className="message-reflect">
                  もっと早く財務改善に取り組んでいれば。<br />
                  万が一に備えた保険指導ができていれば。<br />
                  何か違う未来があったのではないか。
                </p>
                <p>こうした経験が、現在の私の経営支援の原点となっています。</p>
                <p>問題が起きてから対応するのではなく、問題が起きる前に、経営者とともに考え、必要な行動を促していく。</p>
                <p>数字を分析し、伝えるだけでは会社は変わりません。会社の未来を変えるのは、経営者自身の意思決定と行動です。</p>
                <p>だからこそ、経営者の一番身近な相談相手として、時には背中を押し、時にはともに悩みながら、企業の未来を支えていきたいと考えています。</p>
                <p className="message-motto">
                  <strong>数字を変える。<wbr />そのために、<wbr />経営者の行動を変える。</strong>
                  <span>財務コンサルティングで<wbr /><span className="nowrap">「潰れない会社」を創る。</span></span>
                </p>
                <p className="keep">それが、<wbr /><span className="nowrap">株式会社AZUKI総合コンサルティング</span>の<wbr />目指す経営支援です。</p>
                <div className="message-sign">
                  <p className="message-sign-company"><CompanyName /></p>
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
                  <dd><CompanyName /> <span className="nowrap">代表取締役</span><br />山本税務会計事務所 <span className="nowrap">所長</span></dd>
                  <dt>出身</dt>
                  <dd>大阪府</dd>
                  <dt>平成30年</dt>
                  <dd>税理士登録</dd>
                  <dt>&nbsp;</dt>
                  <dd>近畿税理士会 門真支部 租税教育推進委員会 委員長として、門真市・守口市・大東市・四條畷市の小・中学校を中心に租税教室を実施</dd>
                  <dt>令和6年</dt>
                  <dd><CompanyName />設立</dd>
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
                  <td><CompanyName /></td>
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
            <p>資金繰り、財務改善、事業承継、新規事業など、<wbr />経営に関するお悩みを<wbr />お気軽にご相談ください。</p>
            <a href="mailto:azuki-consulting@ncs.jp.net" className="cta-button">経営・財務に関するご相談</a>
          </div>
        </section>
      </main>

      <footer className="App-footer">
        <div className="container">
          <p className="footer-name"><CompanyName /></p>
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
