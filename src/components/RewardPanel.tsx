import { Check, Gift } from "lucide-react";
import type { Reward } from "../types";

interface RewardPanelProps {
  coins: number;
  rewards: Reward[];
  onClaimReward: (id: string) => void;
}

export function RewardPanel({ coins, rewards, onClaimReward }: RewardPanelProps) {
  return (
    <section className="panel rewards-panel">
      <div className="panel-header">
        <div>
          <span className="eyebrow">Rewards</span>
          <h2>Reward wallet</h2>
        </div>
        <span className="coin-balance">{coins} coins</span>
      </div>
      <div className="reward-list">
        {rewards.map((reward) => {
          const canClaim = coins >= reward.cost && !reward.claimed;

          return (
            <article className={`reward-item ${reward.claimed ? "claimed" : ""}`} key={reward.id}>
              <div className="reward-icon">
                {reward.claimed ? <Check size={18} aria-hidden="true" /> : <Gift size={18} aria-hidden="true" />}
              </div>
              <div>
                <strong>{reward.title}</strong>
                <p>{reward.description}</p>
              </div>
              <button
                className="compact-action"
                type="button"
                onClick={() => onClaimReward(reward.id)}
                disabled={!canClaim}
              >
                {reward.claimed ? "Claimed" : `${reward.cost}`}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
