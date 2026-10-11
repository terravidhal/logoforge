#!/bin/sh
# IPv6 filtering on the host (the Hostinger firewall may not cover IPv6): web ports only from
# Cloudflare, Coolify's internal ports closed, SSH untouched. Applied at boot by pare-feu-ipv6.service.
CF6="2400:cb00::/32 2606:4700::/32 2803:f800::/32 2405:b500::/32 2405:8100::/32 2a06:98c0::/29 2c0f:f248::/32"
ip6tables -N TERRA-V6 2>/dev/null || ip6tables -F TERRA-V6
ip6tables -A TERRA-V6 -i lo -j RETURN
ip6tables -A TERRA-V6 -m conntrack --ctstate ESTABLISHED,RELATED -j RETURN
ip6tables -A TERRA-V6 -p tcp --dport 22 -j RETURN
for r in $CF6; do
  ip6tables -A TERRA-V6 -p tcp -m multiport --dports 80,443 -s "$r" -j RETURN
  ip6tables -A TERRA-V6 -p udp --dport 443 -s "$r" -j RETURN
done
ip6tables -A TERRA-V6 -p tcp -m multiport --dports 80,443,6001,6002,8000,8080 -j DROP
ip6tables -A TERRA-V6 -p udp --dport 443 -j DROP
ip6tables -C INPUT -j TERRA-V6 2>/dev/null || ip6tables -I INPUT 1 -j TERRA-V6
