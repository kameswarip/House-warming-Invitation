import React, { useState, useEffect } from 'react';
import { invitationConfig } from '../config/invitationConfig';
import { Clock, Sparkles } from 'lucide-react';
import { LotusMotif, RangoliDivider } from './motifs/TraditionalMotifs';

export const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isCompleted: false,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const targetTime = new Date(invitationConfig.event.targetCountdownDate).getTime();
      const currentTime = new Date().getTime();
      const difference = targetTime - currentTime;

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isCompleted: true,
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({
        days,
        hours,
        minutes,
        seconds,
        isCompleted: false,
      });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeUnits = [
    { label: 'Days', telugu: 'రోజులు', value: timeLeft.days },
    { label: 'Hours', telugu: 'గంటలు', value: timeLeft.hours },
    { label: 'Minutes', telugu: 'నిమిషాలు', value: timeLeft.minutes },
    { label: 'Seconds', telugu: 'సెకన్లు', value: timeLeft.seconds },
  ];

  return (
    <section className="countdown-section py-4 py-md-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            <div className="royal-card p-4 p-md-5 text-center position-relative">
              {/* Header */}
              <div className="d-flex align-items-center justify-content-center gap-2 mb-2">
                <Sparkles size={18} className="text-gold-antique" />
                <span className="font-royal text-gold-deep small fw-bold text-uppercase letter-spacing-2">
                  Counting Down To The Auspicious Moment
                </span>
                <Sparkles size={18} className="text-gold-antique" />
              </div>

              <h3 className="font-decorative text-maroon-royal fs-3 fs-md-2 mb-1">
                Auspicious Muhurtham
              </h3>
              <p className="font-telugu text-muted small mb-4">
                {invitationConfig.event.teluguTithi} • {invitationConfig.event.auspiciousMuhurtham}
              </p>

              {timeLeft.isCompleted ? (
                <div className="p-4 rounded-4 bg-light border border-warning shadow-sm my-3">
                  <LotusMotif size={44} className="mb-2" />
                  <h4 className="font-decorative text-maroon-royal fw-bold">
                    The Sacred Griha Pravesham is Here!
                  </h4>
                  <p className="font-royal text-muted mb-0">
                    We eagerly await your gracious presence at Sri Sai Nilayam.
                  </p>
                </div>
              ) : (
                <div className="d-flex justify-content-center align-items-center gap-2 gap-sm-3 gap-md-4 flex-wrap my-3">
                  {timeUnits.map((unit, index) => (
                    <div key={index} className="countdown-box flex-grow-1" style={{ maxWidth: '110px' }}>
                      <div className="countdown-num font-decorative gold-text-metallic fs-2 fs-md-1 fw-bold line-height-1">
                        {String(unit.value).padStart(2, '0')}
                      </div>
                      <div className="font-royal text-maroon-royal fw-bold small text-uppercase mt-1" style={{ fontSize: '0.75rem' }}>
                        {unit.label}
                      </div>
                      <div className="font-telugu text-muted small" style={{ fontSize: '0.7rem' }}>
                        {unit.telugu}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-4 pt-2">
                <span className="font-script fs-4 text-gold-antique">
                  We eagerly await your gracious arrival!
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
