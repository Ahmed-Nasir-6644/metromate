import React, { useState } from 'react';
import { Clock, AlertCircle, Zap, MapPin, Bus, ChevronDown, ChevronUp } from 'lucide-react';

/**
 * TimelineDisplay Component
 * Displays real-time journey timeline with stop-by-stop information
 */
const TimelineDisplay = ({ route, className = '' }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!route?.timeline) {
    return null;
  }

  const { timeline, realTimeStart12Hour } = route;
  const { summary, stops } = timeline;

  // Convert time to Pakistan Standard Time 12-hour format
  const formatTimePkt = (timeStr, fallbackTime) => {
    // If we only have the fallback (e.g. '11:02 AM') but want to convert it
    const activeTimeStr = timeStr || fallbackTime;
    if (!activeTimeStr) return fallbackTime;
    
    try {
      let hours = 0;
      let minutes = 0;
      let seconds = 0;

      const is12Hour = activeTimeStr.match(/(AM|PM)/i);
      
      if (is12Hour) {
        const match12 = activeTimeStr.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)/i);
        if (!match12) return fallbackTime;
        let h = parseInt(match12[1], 10);
        minutes = parseInt(match12[2], 10);
        const ampm = match12[3].toUpperCase();
        if (ampm === 'PM' && h < 12) h += 12;
        if (ampm === 'AM' && h === 12) h = 0;
        hours = h;
      } else {
        const match24 = activeTimeStr.match(/^(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?/);
        if (!match24) return fallbackTime;
        hours = parseInt(match24[1], 10);
        minutes = parseInt(match24[2], 10);
        seconds = match24[3] ? parseInt(match24[3], 10) : 0;
      }
      
      const d = new Date();
      d.setUTCHours(hours, minutes, seconds, 0);
      
      return new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Karachi',
        hour: 'numeric',
        minute: 'numeric',
        hour12: true
      }).format(d);
    } catch (e) {
      return fallbackTime;
    }
  };

  const displayStartTime = formatTimePkt(summary?.startTime, realTimeStart12Hour);
  const displayEndTime = formatTimePkt(summary?.endTime, summary?.endTime12Hour);

  if (!summary || !stops) {
    return null;
  }

  const headerDurationLabel = route?.duration || summary.totalDurationFormatted;

  return (
    <div className={`w-full ${className}`}>
      {/* Journey Summary Toggle Button */}
      <div 
        className="px-5 py-3 bg-linear-to-r from-blue-50 to-gray-50 border border-blue-100 rounded-lg cursor-pointer hover:bg-linear-to-r hover:from-blue-100 hover:to-gray-100 transition-all"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between gap-3">
          <p className="font-medium text-xs text-gray-600 flex-1 min-w-0 [word-break:break-word]">
            ✨ Your journey from <span className="font-bold text-gray-900">{stops[0]?.stopName}</span> to{' '}
            <span className="font-bold text-gray-900">{stops[stops.length - 1]?.stopName}</span> takes{' '}
            <span className="font-bold text-blue-600">{summary.totalDurationFormatted}</span> including{' '}
            <span className="font-bold text-orange-600">{summary.totalWaitingTimeMinutes} min</span> of waiting time.
          </p>
          <div className="shrink-0">
            {isExpanded ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
          </div>
        </div>
      </div>

      {/* Real Time Journey Banner - Only show when expanded */}
      {isExpanded && (
        <div className="mt-2 bg-linear-to-b from-blue-50 to-white rounded-xl border border-blue-100 overflow-hidden">
          {/* Timeline Header */}
          <div className="bg-linear-to-r from-blue-600 to-blue-500 px-5 py-4 text-white">
            <div className="flex items-center gap-3 mb-3">
              <Clock size={18} />
              <h3 className="font-bold text-sm uppercase tracking-wide">Real-Time Journey</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs opacity-80 font-medium">Start Time</p>
                <p className="font-bold text-sm">{displayStartTime}</p>
              </div>
              <div>
                <p className="text-xs opacity-80 font-medium">End Time</p>
                <p className="font-bold text-sm">{displayEndTime}</p>
              </div>
              <div>
                <p className="text-xs opacity-80 font-medium">Waiting</p>
                <p className="font-bold text-sm">{summary.totalWaitingTimeMinutes} min</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimelineDisplay;
