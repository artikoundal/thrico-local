import React, { useEffect } from 'react';
import { 
  Trophy, Gift, Users, Zap, TrendingUp, Flame, Award, Star, 
  Heart, Crown, Rocket, Sparkles, Target, Briefcase, ShieldCheck, 
  ThumbsUp, Gem, MessageSquare, Activity, Share2 
} from 'lucide-react';

export default function Hero() {
  useEffect(() => {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }, []);

  return (
    <div className="hero-wrapper" id="home">
      <main className="hero-section">
        {/* Concentric Rotating Orbit Rings (Background Animation) */}
        <div className="orbit-container">

          {/* Outer Ring (12 Dynamic Nodes - 30deg intervals) */}
          <div className="orbit-ring-outer">
            {/* 1. 0deg */}
            <div className="orbit-item orbit-item-outer pos-outer-0">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23060535/outer-Circle02.png"
                    alt="Reduce Customer Acquisition Cost (CAC)" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-amber" title="Reduce CAC">
                  <Trophy size={18} />
                </div>
              </div>
            </div>

            {/* 2. 30deg */}
            <div className="orbit-item orbit-item-outer pos-outer-30">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23060549/outer-Circle08.png"
                    alt="Reward User Generated Content (UGC)" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-pink" title="Reward UGC">
                  <Gift size={18} />
                </div>
              </div>
            </div>

            {/* 3. 60deg */}
            <div className="orbit-item orbit-item-outer pos-outer-60">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23060547/outer-Circle07.png"
                    alt="Drive Customer Referrals" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-blue" title="Drive Referrals">
                  <Users size={18} />
                </div>
              </div>
            </div>

            {/* 4. 90deg */}
            <div className="orbit-item orbit-item-outer pos-outer-90">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23060550/outer-Circle09.png"
                    alt="Boost Repeat Purchases" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-purple" title="Boost Repeat Purchases">
                  <Zap size={18} />
                </div>
              </div>
            </div>

            {/* 5. 120deg */}
            <div className="orbit-item orbit-item-outer pos-outer-120">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23060544/outer-Circle05.png"
                    alt="Increase Customer Lifetime Value (CLTV)" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-emerald" title="Increase CLTV">
                  <TrendingUp size={18} />
                </div>
              </div>
            </div>

            {/* 6. 150deg */}
            <div className="orbit-item orbit-item-outer pos-outer-150">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062226/outer-Circle01.png"
                    alt="Boost Employee Engagement" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-orange" title="Boost Employee Engagement">
                  <Flame size={18} />
                </div>
              </div>
            </div>

            {/* 7. 180deg */}
            <div className="orbit-item orbit-item-outer pos-outer-180">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062308/outer-circle11.png"
                    alt="Increase Employee Advocacy" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-indigo" title="Increase Employee Advocacy">
                  <Award size={18} />
                </div>
              </div>
            </div>

            {/* 8. 210deg */}
            <div className="orbit-item orbit-item-outer pos-outer-210">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062359/outer-Circle12.png"
                    alt="Reward Employee Content Sharing" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-amber" title="Reward Content Sharing">
                  <Star size={18} />
                </div>
              </div>
            </div>

            {/* 9. 240deg */}
            <div className="orbit-item orbit-item-outer pos-outer-240">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062448/outer-13.png"
                    alt="Promote Employee Wellbeing" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-rose" title="Promote Wellbeing">
                  <Heart size={18} />
                </div>
              </div>
            </div>

            {/* 10. 270deg */}
            <div className="orbit-item orbit-item-outer pos-outer-270">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062532/outer-Circle14.png"
                    alt="Reward Employee Excellence" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-purple" title="Reward Excellence">
                  <Crown size={18} />
                </div>
              </div>
            </div>

            {/* 11. 300deg */}
            <div className="orbit-item orbit-item-outer pos-outer-300">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062939/outer-20.png"
                    alt="Accelerate Students Engagement" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-cyan" title="Accelerate Engagement">
                  <Rocket size={18} />
                </div>
              </div>
            </div>

            {/* 12. 330deg */}
            <div className="orbit-item orbit-item-outer pos-outer-330">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/23062658/outer-Circle18.png"
                    alt="Create Lifelong Alumni Networks" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-pink" title="Lifelong Networks">
                  <Sparkles size={18} />
                </div>
              </div>
            </div>
          </div>

          {/* Inner Ring (8 Dynamic Nodes - 45deg intervals) */}
          <div className="orbit-ring-inner">
            {/* 1. 0deg */}
            <div className="orbit-item orbit-item-inner pos-inner-0">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22120614/Inner-Circle1.png"
                    alt="Enable Mentorship Programs" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-blue" title="Enable Mentorship">
                  <Target size={18} />
                </div>
              </div>
            </div>

            {/* 2. 45deg */}
            <div className="orbit-item orbit-item-inner pos-inner-45">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22120600/inner-circle-10.png"
                    alt="Facilitate Career Exchange" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-emerald" title="Facilitate Career Exchange">
                  <Briefcase size={18} />
                </div>
              </div>
            </div>

            {/* 3. 90deg */}
            <div className="orbit-item orbit-item-inner pos-inner-90">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22120604/inner-circle-9.png"
                    alt="Strengthen Academia Branding" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-purple" title="Strengthen Branding">
                  <ShieldCheck size={18} />
                </div>
              </div>
            </div>

            {/* 4. 135deg */}
            <div className="orbit-item orbit-item-inner pos-inner-135">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22120605/inner-circle-8.png"
                    alt="Increase Member Engagement" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-amber" title="Increase Member Engagement">
                  <ThumbsUp size={18} />
                </div>
              </div>
            </div>

            {/* 5. 180deg */}
            <div className="orbit-item orbit-item-inner pos-inner-180">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22120606/inner-circle-7.png"
                    alt="Increase Membership Value" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-rose" title="Membership Value">
                  <Gem size={18} />
                </div>
              </div>
            </div>

            {/* 6. 225deg */}
            <div className="orbit-item orbit-item-inner pos-inner-225">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22120609/inner-circle-4.png"
                    alt="Enable Member Networking" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-cyan" title="Enable Member Networking">
                  <MessageSquare size={18} />
                </div>
              </div>
            </div>

            {/* 7. 270deg */}
            <div className="orbit-item orbit-item-inner pos-inner-270">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22120608/inner-circle-5.png"
                    alt="Promote Employee Wellbeing" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-orange" title="Promote Wellbeing">
                  <Activity size={18} />
                </div>
              </div>
            </div>

            {/* 8. 315deg */}
            <div className="orbit-item orbit-item-inner pos-inner-315">
              <div className="avatar-card">
                <div className="avatar-img-wrapper">
                  <img 
                    src="https://d1mluk3as397pq.cloudfront.net/wp-content/uploads/2026/09/22120610/inner-circle-3.png"
                    alt="Centralize Member Communications" 
                    className="avatar-img-inner"
                    loading="eager"
                  />
                </div>
                <div className="avatar-badge badge-indigo" title="Centralize Communications">
                  <Share2 size={18} />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Central Hero Content */}
        <div className="hero-content">
          <h1 className="hero-title">
            Build <br />Thriving Communities
          </h1>
          <p className="hero-subtitle text-center">
            Turn fans, followers, members, customers, employees and alumni into active ambassadors. Unified
            community infrastructure – gamification, social, commerce-ready platform – your audience, your
            data, your community.
          </p>

          <div className="d-flex flex-row flex-md-row justify-content-center align-items-center gap-3 mt-4">
            <a 
              href="https://accounts.thrico.com/sign-up" 
              className="white-btn" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Start Free Trial
            </a>
            <a 
              className="thrico-btns" 
              href="https://accounts.thrico.com/book-demo" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Book A Demo
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
