/* Layer authored cases over stable IDs. Keep stored progress and source provenance intact. */
(function () {
  'use strict';
  const corpus = window.JR_KNOWLEDGE;
  if (!corpus) return;
  const cases = window.LearnCases || {};
  const videos = window.LearnVideos || {};
  const lessons = new Map(corpus.lessons.map(l => [l.id, l]));
  const parent = l => lessons.get(l.verification?.parentLessonId) || l;
  // Each topic can share a demonstration, with its own teaching note.
  // Original second examples. Each keyed lesson identifies its application
  // group, independent of array order and of the group's current video.
  // Keep the prediction, cue and reasoning separate so opening a hint
  // never needs to give away the result.
  const variations = {
    "cloud-v07-proc-process-information": [
      "Two snapshots show PID 82, but the recorded start times differ. Can you subtract their CPU counters?",
      "Check process identity before computing a difference.",
      "No. A PID can be reused. Start a new series for the later process."
    ],
    "cloud-linux-filesystem": [
      "An app needs a socket for this boot and cached images that can be regenerated. Which paths fit?",
      "Separate live runtime state from reusable data.",
      "Use /run for the socket and /var/cache for the images. Both must be safe to recreate."
    ],
    "cloud-ad-structure": [
      "An employee moves to another organizational unit in the same domain. Must the domain membership change?",
      "Sketch the directory tree.",
      "No. Both containers sit under one domain. Check the destination’s inherited policies and delegated permissions."
    ],
    "cloud-ad-replication": [
      "Two sites synchronize hourly at :15. An update arrives at 09:16. When is its next opportunity to cross the link?",
      "Find the next scheduled exchange.",
      "10:15, a wait of 59 minutes. That is an opportunity, not a promise of delivery."
    ],
    "cloud-v05-dns-in-active-directory": [
      "An SRV reply names dc2.example.test on port 389. Its address lookup fails. Which part worked?",
      "Separate locating a service from locating its host.",
      "The service target and port were returned. The client still needs a reachable address for dc2."
    ],
    "cloud-v05-fsmo-roles": [
      "Two forests each hold a single domain. How many schema master assignments should exist?",
      "Count forests, then domains.",
      "Two. Each forest has its own schema, even when both forests belong to one company."
    ],
    "cloud-v05-amazon-ebs": [
      "A worker publishes a completed archive that many readers fetch by key. Does it need to share a mounted disk?",
      "Identify how readers address the data.",
      "No. S3 can serve the archive as an object. EBS instead exposes blocks to attached compute."
    ],
    "cloud-v05-amazon-vpc-route-tables": [
      "A subnet has two visible VPC route tables but no explicit association. Where should you inspect the effective routes?",
      "Check the association before comparing prefixes.",
      "Read the VPC’s main table. The subnet implicitly uses it rather than combining both tables."
    ],
    "cloud-v05-aws-iam": [
      "A role can read reports under one bucket prefix. A new file appears under a sibling prefix. Is the existing grant sufficient?",
      "Compare the resource paths.",
      "No. The new key falls outside that grant. Check whether a separate applicable statement covers it."
    ],
    "cloud-v06-aws-network-acl-rule-ordering": [
      "A new connection passes subnet rules but matches no inbound security group grant. Will the application receive it?",
      "Think about independent filters.",
      "No. Both layers must permit the new flow. A subnet allowance alone cannot grant instance access."
    ],
    "cloud-v06-azure-availability-zones": [
      "A service needs four replicas after losing any one of three zones. Is a 3, 2, 1 split enough?",
      "Remove the busiest zone.",
      "Only three survive the worst loss. A 2, 2, 2 split leaves four after any single loss."
    ],
    "cloud-v07-azure-load-balancer": [
      "All four backends depend on one database. Their separate health pages return 200 during a database outage. Does another backend solve the outage?",
      "Name the shared dependency.",
      "No. The probe proves that the health page responds. Test a representative read to assess the service users need."
    ],
    "cloud-v05-azure-managed-identities": [
      "An Azure app can get a token but cannot read a secret. Does the identity need to be recreated?",
      "Separate identity from permission.",
      "First check the token audience and the identity’s read permission on that vault. A token alone grants no such entitlement."
    ],
    "cloud-v05-azure-network-security-groups": [
      "A subnet NSG permits a new inbound flow and the NIC NSG denies it. Does the subnet decision prevail?",
      "Evaluate each rule set separately.",
      "The connection fails. Both applicable NSGs must allow the traffic. Priorities do not merge across groups."
    ],
    "cloud-azure-vnet": [
      "A VNet contains 10.5.0.0/24. Would a proposed 10.5.0.128/25 subnet be disjoint from that existing subnet?",
      "Expand the last octet.",
      "No. Addresses 128 through 255 already belong to the /24. Choose a nonoverlapping range within the VNet."
    ],
    "cloud-v07-bash-append-redirection": [
      "A shell starts with both streams on the terminal. Where do messages go after 2>&1 >report?",
      "Follow the left-to-right order.",
      "Standard error keeps a copy of the terminal destination. Only standard output moves to report."
    ],
    "cloud-v07-bgp-autonomous-systems": [
      "Two loop-free BGP paths have different lengths. Must the shorter one win under every import policy?",
      "Think about administrative preference.",
      "No. A higher local preference can favor the longer path. AS count alone cannot predict the selected route."
    ],
    "cloud-v07-bitlocker-full-volume-encryption": [
      "A laptop is unlocked and a user opens a document. Should disk encryption prevent the application from reading it?",
      "Identify when the volume is protected.",
      "No. BitLocker protects stored data on a locked volume. File permissions govern ordinary access after unlock."
    ],
    "cloud-v07-cgroup-v2-hierarchy": [
      "A parent permits 64 tasks. It has 4 directly, and its children have 20 and 39. How much headroom remains?",
      "Account for all descendants and the parent itself.",
      "One task. The combined count is 63, even if both children have larger individual limits."
    ],
    "cloud-v07-cgroup-namespaces": [
      "Two containers see the same mounted paths but different hostnames. Must their namespace configurations be identical?",
      "Identify the resource behind each observation.",
      "No. UTS and mount namespaces are separate. Even matching paths do not prove that the mount namespace is shared."
    ],
    "cloud-v06-linux-network-namespace-isolation": [
      "A route appears in one network namespace. Should a process in another automatically see it?",
      "Ask who owns the route table.",
      "No. Each namespace maintains its own routing state. Similar interface names do not imply identical forwarding."
    ],
    "cloud-v07-conditional-access-policies": [
      "One applicable policy accepts MFA or a managed device. Another requires a managed device. Is MFA alone enough?",
      "Separate alternatives inside a policy from requirements across policies.",
      "No. MFA meets the first condition. The second policy still requires a managed device."
    ],
    "cloud-v07-dhcp-client-bound-state": [
      "A client receives a four-hour lease at 10:00 and a new four-hour lease at 11:30. When does the new lease expire without another renewal?",
      "Use the latest grant as time zero.",
      "15:30. The replacement lease supplies its own lifetime. Adding four hours to the original expiry would overstate it."
    ],
    "cloud-v07-dns-a-records": [
      "An IPv4 name resolves correctly, yet a reverse query finds no name. Are the answers inconsistent?",
      "Compare the two query directions.",
      "No. The forward A record and reverse PTR record live under separate names and can have different administrators."
    ],
    "cloud-v07-dns-authoritative-server": [
      "A resolver has a valid cached delegation and the child server’s address. Must it ask the root again for an uncached name in that child zone?",
      "Find the closest usable cached referral.",
      "No. It can query the child’s authoritative server directly and cache the answer under its own TTL."
    ],
    "cloud-v07-dns-ttl-and-caching": [
      "A resolver has 20 seconds left on an old answer. The owner lowers its authoritative TTL to 5 seconds. When does the cached copy normally expire?",
      "Identify which TTL the resolver received.",
      "After the remaining 20 seconds. A new TTL takes effect when a fresh response reaches that resolver."
    ],
    "cloud-v05-private-ipv4-address-blocks": [
      "Two offices use the same private /24 independently. What problem appears when they join a single routed network?",
      "Consider a packet addressed to a host number used by both sites.",
      "A destination address alone cannot identify the intended site. Private address space permits reuse without ensuring uniqueness after a merger."
    ],
    "cloud-v07-file-ownership": [
      "An owner has mode 460 on a regular file and also belongs to its group. Can the owner write through group membership under basic Unix permissions?",
      "Choose the applicable permission class first.",
      "No. The owner class applies and grants read only. Group write permission is not added to the owner bits."
    ],
    "cloud-v05-group-policy-inheritance": [
      "A computer moves between OUs while the user account stays put. Which ordinary policies should you compare first for a changed machine setting?",
      "Locate the object receiving the setting.",
      "Compare the computer policies inherited at the old and new locations. User location alone does not explain the machine’s policy."
    ],
    "cloud-v07-hard-links": [
      "A hard-linked file has three directory entries. Two are removed. What remains?",
      "Track the inode’s link count.",
      "One entry still names the same file. Removing names does not create copies or truncate the remaining contents."
    ],
    "cloud-v07-http-cache-validation": [
      "A client validates a cached photo with its old ETag. The server now has different content and a new tag. What should a successful conditional GET return?",
      "Check whether the validator still matches.",
      "A 200 response with the current representation and its validator. A 304 would tell the client to reuse stale content."
    ],
    "cloud-v07-iana-service-port-registry": [
      "A service accepts connections on port 8443. Two clients both use local port 51000 from different IP addresses. Can the server distinguish them?",
      "Write down both endpoint pairs.",
      "Yes. Their remote addresses differ, making the TCP connection tuples distinct even though both port pairs match."
    ],
    "cloud-v07-icmp-destination-unreachable": [
      "A web page loads while echo requests time out. Which claim is still justified?",
      "Name the protocol that actually succeeded.",
      "The tested web connection worked at that time. Echo traffic might be filtered, lost or ignored. A timeout alone cannot distinguish those causes."
    ],
    "cloud-ethernet-frame": [
      "A router forwards a packet onto a different Ethernet LAN without NAT. Does the incoming frame travel unchanged?",
      "Separate the packet from its link-layer envelope.",
      "No. The router constructs a new frame for the outgoing link. The packet’s destination IP can stay the same while the destination MAC changes."
    ],
    "cloud-intune-compliance": [
      "A laptop has a passing compliance report from last month but no recent check-in. Can you certify its present condition from that result?",
      "Check the age of the evidence.",
      "No. The report describes an earlier evaluation. Compare its timestamp with policy freshness requirements and obtain a current assessment."
    ],
    "cloud-v07-ipv6-128-bit-addresses": [
      "How many zero groups does :: replace in 2001:db8:5::8:1?",
      "Count explicit 16-bit groups.",
      "Five groups are written, so three are missing. The expanded address has eight groups totaling 128 bits."
    ],
    "cloud-v05-ipv6-duplicate-address-detection": [
      "A tentative IPv6 address receives a valid conflicting advertisement during duplicate detection. Should the address become usable?",
      "Identify the question duplicate detection asks.",
      "No. The conflict indicates another claimant. Resolve the duplicate before assigning that address."
    ],
    "cloud-v07-ipv6-extension-headers": [
      "An IPv6 source starts with Hop Limit 3. Can the packet pass through three forwarding routers?",
      "Subtract one for each forwarding hop.",
      "The first two leave 2 then 1. The third cannot forward the packet after the value reaches zero."
    ],
    "cloud-v07-ipv6-path-mtu-discovery": [
      "A 1500-byte IPv6 packet meets a 1420-byte next link. How much smaller must the packet become, assuming no tighter link?",
      "Compare the entire packet to the link ceiling.",
      "At least 80 bytes smaller. The source can adjust after a Packet Too Big message. IPv6 forwarding routers do not fragment the packet."
    ],
    "cloud-v06-ipv6-router-advertisements": [
      "An IPv6 router advertises a default route but the only prefix has its autonomous flag clear. Can a host form an address from that prefix using SLAAC?",
      "Separate the router lifetime from the prefix flags.",
      "No. The host may learn a default router while still needing a different source of address configuration."
    ],
    "cloud-v06-kerberos-key-distribution-center": [
      "A client has a Kerberos ticket for a print service. Can it present that same ticket to a distinct file service principal?",
      "Read the ticket’s intended service.",
      "No. The ticket is scoped to the print service. The file service needs a ticket issued for its own principal."
    ],
    "cloud-k8s-config": [
      "A ConfigMap value enters a container through an environment variable. Does editing the ConfigMap change that running process’s environment?",
      "Identify when the value is read.",
      "No. The variable is set when the container starts. A replacement must start to take the new environment value."
    ],
    "cloud-k8s-scheduling": [
      "A cluster has 6 free CPU across three nodes, each with 2 free. Can one Pod requesting 3 CPU fit?",
      "Use per-node capacity.",
      "No. A Pod must fit on one node. Adding the three capacities hides the placement constraint."
    ],
    "cloud-v07-kubernetes-cpu-requests": [
      "A Pod requests 200m CPU and has a 600m limit. Five such Pods are placed together. How much CPU request budget do they consume?",
      "Add requests separately from limits.",
      "The requests total 1000m, or one CPU. The five limits total 3000m and describe a different constraint."
    ],
    "cloud-v07-kubernetes-cronjob": [
      "A batch job retries after writing part of an output. Why might the final file contain duplicate rows despite a single successful completion?",
      "Separate attempts from completed Jobs.",
      "A failed attempt may have left partial rows. Using the same record keys across retries can make repeated writes safe."
    ],
    "cloud-v07-kubernetes-daemonset": [
      "A node agent should run once on each GPU node. Would a Deployment with the same replica count guarantee that placement?",
      "Compare an aggregate count with a per-node rule.",
      "No. A DaemonSet restricted to eligible GPU nodes expresses the per-node requirement. A count alone leaves placement open."
    ],
    "cloud-v07-kubernetes-deployment": [
      "A Deployment requests seven replicas with 25% maxSurge and 25% maxUnavailable. What counts result?",
      "The two percentages round differently.",
      "Surge rounds up to 2. Unavailable rounds down to 1. The rollout targets at least six available replicas."
    ],
    "cloud-v06-kubernetes-dns-discovery": [
      "A Service DNS name resolves to its cluster IP but no ready backend remains. Does the DNS result establish availability?",
      "Separate discovery from endpoint selection.",
      "No. The address can persist without a serving endpoint. Check which backends are ready for that Service."
    ],
    "cloud-v05-kubernetes-horizontal-autoscaling": [
      "A workload has five replicas, a target of 40 requests per Pod and an average of 64. The maximum is seven. What is the capped recommendation?",
      "Compute the raw ratio before applying the limit.",
      "Five times 64/40 gives eight. The configured ceiling restricts the recommendation to seven, ignoring stabilization and other policies."
    ],
    "cloud-v05-kubernetes-ingress": [
      "A Prefix route matches /shop. Which paths match among /shop/cart and /shopping?",
      "Compare complete path elements.",
      "Only /shop/cart matches. The first element of /shopping is a different name."
    ],
    "cloud-v05-kubernetes-limitranges": [
      "A namespace has a quota of ten Pods. Nine already count toward it. A Deployment asks to add three. How many can the quota admit now?",
      "Compute remaining headroom before scheduling.",
      "One. Admission can reject the other two even if the cluster has enough CPU."
    ],
    "cloud-v07-kubernetes-liveness-probe": [
      "A Pod fails readiness while its liveness probe still succeeds. Should the restart count rise just because of readiness?",
      "Separate traffic eligibility from restart decisions.",
      "No. Readiness changes whether the Pod normally receives Service traffic. A readiness failure alone does not restart the container."
    ],
    "cloud-v06-kubernetes-namespace-scope": [
      "A team wants to reuse a name for two PersistentVolumes in separate namespaces. Is namespace separation enough?",
      "Look up the scope of the resource type.",
      "No. PersistentVolumes are cluster-scoped. Their claims are namespaced, so claim names can repeat across namespaces."
    ],
    "cloud-v05-kubernetes-networkpolicy": [
      "One policy selects a destination Pod and permits two client groups. A second adds one of those groups again. Does this narrow the first policy?",
      "Combine the applicable ingress allowances.",
      "No. Allowed sources form a union. Repeating one group does not remove the other."
    ],
    "cloud-v05-kubernetes-node-affinity": [
      "A required rule says zone A and a tolerated taint allows zone B nodes. Can a Pod use an available node in zone B?",
      "Separate a toleration from required affinity.",
      "No. The toleration addresses a taint. It does not satisfy the required zone rule."
    ],
    "cloud-v07-kubernetes-persistentvolume": [
      "A bound 40 GiB volume holds 8 GiB of data. Can the controller offer the remaining 32 GiB to an unrelated claim?",
      "Look at the binding rather than filesystem usage.",
      "No. The volume is bound as a unit. Free space inside it does not create another unbound volume."
    ],
    "cloud-v07-kubernetes-pod": [
      "An app and a helper in one ordinary Pod each need the same TCP port on all interfaces. Can both open exclusive listeners?",
      "Count network namespaces.",
      "They share one Pod network namespace. With exclusive binds one fails. Choose separate ports."
    ],
    "cloud-v05-kubernetes-pod-disruption-budgets": [
      "Five healthy replicas have a budget of maxUnavailable 1. One crashes. Can another healthy replica normally be evicted now?",
      "Count existing unavailability first.",
      "No. The first loss consumes the budget even though the disruption was involuntary."
    ],
    "cloud-v07-kubernetes-qos-burstable": [
      "One ordinary container requests memory but has no matching CPU request or limits. There are no defaults. Which Pod QoS class applies?",
      "Exclude the classes with stricter conditions.",
      "Burstable. A memory request excludes BestEffort and the missing matching resources exclude Guaranteed."
    ],
    "cloud-k8s-rbac": [
      "Two workloads share a namespace but use distinct service accounts. Only one account receives a RoleBinding. Does the other inherit it?",
      "Identify the named subject.",
      "No. Being in the same namespace does not make the other account a subject of that binding."
    ],
    "cloud-k8s-reconciliation": [
      "A controller sees four matching workers when the desired count drops from four to two. What is the difference and direction of correction?",
      "Subtract current from desired.",
      "Two minus four is negative two. The controller should reduce the pool by two and observe again."
    ],
    "cloud-v06-kubernetes-service-abstraction": [
      "All backend Pods are replaced while a ClusterIP Service remains. Must clients update their saved Service IP?",
      "Separate the front-end address from endpoint membership.",
      "No. Endpoint membership can change while the Service keeps its address. Existing connections may still break."
    ],
    "cloud-v07-kubernetes-statefulset": [
      "An orders StatefulSet has four replicas with the default start ordinal. A new fifth replica joins. What is its name?",
      "Start counting at zero.",
      "orders-4. The earlier replicas retain names orders-0 through orders-3."
    ],
    "cloud-v07-kubernetes-taints": [
      "A node has two NoSchedule taints. A new Pod tolerates only one. Is the node eligible under this test?",
      "Remove only matching taints from consideration.",
      "No. The remaining NoSchedule taint still blocks placement."
    ],
    "cloud-v07-lab-build-a-nat-translation-table": [
      "A gateway forgets a dynamic port mapping while a response is in flight. Can the public address alone identify the internal recipient?",
      "Compare what two internal hosts might share.",
      "No. The missing association supplied the internal address and port. A shared public address alone is ambiguous."
    ],
    "cloud-v07-lab-compare-route-specificity": [
      "A router has a default route and a single-host /32 route for 192.0.2.6. Which path takes 192.0.2.7?",
      "Check every bit required by the host route.",
      "The default route. The /32 covers exactly one address and misses .7."
    ],
    "cloud-v07-lab-evaluate-ordered-firewall-rules": [
      "A first-match filter has an unmatched rule, a matching allow, then a matching deny. Which rule should a review cite?",
      "Stop at the first matching row.",
      "The second rule permits the request. The third row does not participate in this decision."
    ],
    "cloud-v07-lab-explore-prometheus-labels": [
      "A metric already has 15 series. Two versions now report every existing label combination. How many current series if version is a new label?",
      "Count unique complete label sets.",
      "Thirty, assuming both versions remain active. Sampling twice as often would increase points per series instead."
    ],
    "cloud-v07-lab-inspect-an-ssh-session-stack": [
      "Two logical channels share one SSH transport. A shell channel closes cleanly. Must the other channel close?",
      "Compare channel lifetime with connection lifetime.",
      "No. Channels can close independently. Loss of the underlying transport would affect both."
    ],
    "cloud-ssh-keys": [
      "A private key appears in an inventory export by mistake. Is deleting the file enough to restore confidence in it?",
      "Consider copies already made.",
      "No. Retire the affected authorization, provision a fresh key pair through approved procedures and review exposure. Removing one copy cannot recall others."
    ],
    "cloud-v06-lab-learn-a-switch-mac-table": [
      "A bridge learned an address on port 2, then receives a frame from it on port 5 in the same VLAN. What should its dynamic entry show?",
      "Learning uses the source address.",
      "Port 5 after ordinary relearning. New traffic to that address should follow the updated entry."
    ],
    "cloud-v07-ldap-bind-operation": [
      "An LDAP search has base scope at an OU with ten users beneath it. How many child entries can this search return?",
      "Distinguish the base object from its children.",
      "Zero. Base scope examines the named object only, even if all ten users would satisfy the filter."
    ],
    "cloud-v05-linux-mount-points": [
      "A mount succeeds at a new directory while a process still has an older file open there. Does that descriptor automatically point into the new filesystem?",
      "Separate name lookup from an existing reference.",
      "No. New path lookups cross the mount. The open descriptor still identifies the earlier file."
    ],
    "cloud-v05-linux-signals": [
      "A process blocks a standard signal while three instances arrive. Is a count of three handler calls guaranteed on unblock?",
      "Check how pending standard signals are represented.",
      "No. Repeated instances can coalesce while pending. Use a counted record when each event matters."
    ],
    "cloud-linux-lvm": [
      "A volume group has 25 free extents of 4 MiB. Is a thick allocation of 104 MiB possible?",
      "Convert the request to whole extents.",
      "It needs 26 extents. The available 100 MiB falls one extent short."
    ],
    "cloud-entra-id": [
      "A directory contains two users with the same display name. Can an access review treat the rows as duplicates?",
      "Identify an attribute that distinguishes the accounts.",
      "Compare their directory object IDs. Matching display names can belong to different people."
    ],
    "cloud-v07-ntp-clock-synchronization": [
      "A clock falls behind by 12 ms over 600 seconds with no corrections. What is its mean fractional drift in ppm?",
      "Convert milliseconds to seconds.",
      "0.012 divided by 600 is 0.00002. The clock runs slow by about 20 parts per million."
    ],
    "cloud-v07-ospf-areas": [
      "A route costs 7 + 4. A second route costs 5 + 5. The first link of the first route drops to 4. Which intra-area route is now cheaper?",
      "Recompute the whole path.",
      "The first route now costs 8 versus 10, reversing the earlier choice."
    ],
    "cloud-linux-packages": [
      "An application needs library version 3 or higher. Only version 2 is installed, and the approved repository has no newer version. Can refreshing the local list alone satisfy it?",
      "Separate metadata freshness from package availability.",
      "No. The required dependency is absent from the repository. Choose a compatible build or an approved source containing that dependency."
    ],
    "cloud-v06-powershell-object-pipeline": [
      "A list of process objects has three rows named worker with counts 4, 7 and 2. What is lost if you first select only the name?",
      "List the properties the sum requires.",
      "The counts disappear. Sum the numeric property to obtain 13 before projecting a name-only view."
    ],
    "cloud-v05-powershell-remoting": [
      "Three approved remote inventory results contain a process numbered 88. How many hosts reported it, assuming one row from each?",
      "Decide where a process ID is unique.",
      "Three. Associate each row with its source host. Grouping solely by PID would merge unrelated observations."
    ],
    "cloud-v05-python-subprocess": [
      "A child writes a warning to stderr but exits with code 0. Does Python’s check=True alone raise a process error?",
      "Identify which result the check inspects.",
      "No. check=True acts on nonzero exit status. Interpret warnings separately using the program’s documented contract."
    ],
    "cloud-v05-selinux-enforcing-mode": [
      "A process has the required SELinux permission but ordinary file permissions deny its read. Can SELinux permission alone authorize access?",
      "Evaluate both access checks.",
      "No. The ordinary permission check must also succeed. Inspect the requesting identity and the file’s mode or ACL."
    ],
    "cloud-v07-smb-file-sharing": [
      "A share permits read only while the file permits modification. Would local access on the file server necessarily have the same restriction?",
      "Identify which checks belong to the network path.",
      "No. A local path does not cross the SMB share. The local filesystem rules still apply."
    ],
    "cloud-v07-systemd-ordering-dependencies": [
      "A service lists Wants and After for a helper. The helper fails to start. Must the service also fail solely because of those two directives?",
      "Separate ordering from failure propagation.",
      "No. After waits for the helper’s start job to finish. Wants is a weak dependency, so the service may still start."
    ],
    "cloud-v07-systemd-socket-activation": [
      "A socket-activated service is stopped while its socket remains listening. Does that state prove the service is broken?",
      "Distinguish readiness to accept work from an active worker.",
      "No. A new connection can trigger the service. Confirm the result using the activation event and service status."
    ],
    "cloud-v07-systemd-target-units": [
      "Two services are both wanted by one target. Must one finish starting before the other starts?",
      "Look for a relationship between the two service jobs.",
      "No. Their common target alone does not impose an order between them."
    ],
    "cloud-v07-systemd-timer-units": [
      "A service starts at 13:00 and becomes inactive at 13:04. Its timer uses OnUnitInactiveSec=10min. What is the nominal next trigger?",
      "Choose the event that starts the interval.",
      "13:14. Count from inactivity at 13:04, before accounting for any scheduling tolerance."
    ],
    "cloud-linux-journal": [
      "A service logs the same message on two boots. Which field distinguishes the runs even if wall clocks overlap?",
      "Choose a field tied to one system start.",
      "Use the journal boot ID. Wall-clock order alone can mislead after a clock correction."
    ],
    "cloud-v07-tcp-checksum": [
      "A transport checksum passes but the payload contains an incorrect total supplied by the sender. Should the checksum have rejected it?",
      "Separate transport integrity from application meaning.",
      "No. A sender can compute a valid checksum over a mistaken value. The receiving application must check its own invariants."
    ],
    "cloud-v07-tcp-connection-establishment": [
      "A client receives a TCP SYN and ACK acknowledging 501 after sending only a SYN. What initial sequence number did the client use?",
      "Count the sequence space consumed by SYN.",
      "500. The acknowledgment gives the next expected sequence number and the SYN used one."
    ],
    "cloud-tcp-flow-control": [
      "A receiver advertises a 40 KiB window. The congestion window is 16 KiB and 12 KiB is outstanding. How much room remains under just these limits?",
      "Use the smaller ceiling first.",
      "Four KiB. The congestion window limits this example, so subtract 12 from 16."
    ],
    "cloud-v07-tcp-retransmission-timer": [
      "A sender retransmits 200 bytes beginning at sequence 600. Does the repeated data acquire a fresh range of numbers?",
      "Identify what the sequence numbers label.",
      "No. The repeated bytes still occupy 600 through 799. The receiver can recognize overlapping data."
    ],
    "cloud-v07-terraform-configuration-language": [
      "A subnet description refers directly to the network object’s ID. Can moving its text above the network block remove that dependency?",
      "Read the reference graph.",
      "No. The reference creates an ordering dependency independent of the blocks’ order in the file."
    ],
    "cloud-v07-tls-1-3-handshake-keys": [
      "A TLS client reaches a server with a trusted certificate for a different hostname. Should the expected service identity pass validation?",
      "Check the intended name independently of issuer trust.",
      "No. A trusted issuer does not establish that the certificate names the requested service."
    ],
    "cloud-troubleshoot-dns": [
      "An HTTPS request returns an application-generated 404. Should troubleshooting begin with a missing DNS answer for this request?",
      "Work backward from the received response.",
      "No. A responding HTTPS endpoint was reached. Check the requested host, path and routing before inferring that the application resource exists."
    ],
    "cloud-v07-udp-header-fields": [
      "A sender transmits two 20-byte UDP messages. If both arrive, can a receiver assume a single 40-byte message?",
      "Count datagram boundaries.",
      "No. They are two distinct messages. The same total byte count does not combine their boundaries."
    ],
    "cloud-vlan-tagging": [
      "A switch learns the same source MAC on two different VLANs using independent VLAN learning. Is this necessarily a move between ports?",
      "Identify the forwarding table key.",
      "No. Each VLAN can hold its own entry. Compare ports within the same VLAN before declaring a move."
    ],
    "cloud-v06-vxlan-network-identifier": [
      "A lab reserves four VNI bits to distinguish tenants and eight for segments within each tenant. How many combinations can the allocation encode before reservations?",
      "Multiply the numbers of bit patterns.",
      "16 × 256 gives 4096 combinations. This describes the lab allocation only, not the full VXLAN identifier space."
    ],
    "cloud-v07-arp-request-and-reply": [
      "A host changes the IP of a remote application while keeping the same Ethernet gateway. Must the gateway MAC change?",
      "Identify which device is on the local link.",
      "No. Both packets can use the same first-hop MAC while carrying different destination IP addresses."
    ],
    "cloud-v07-sysfs-device-and-kernel-objects": [
      "A device inventory path in sysfs is present but the corresponding serial attribute is absent. Does this prove the device is missing?",
      "Separate an object from an optional attribute.",
      "No. The kernel object is visible. Its driver may not expose that attribute, so mark the serial unknown."
    ],
    "cloud-v05-amazon-ec2": [
      "One EC2 worker processes 90 jobs per hour. A backlog of 360 jobs must clear in two hours while 90 more arrive each hour. How many identical workers are needed at minimum?",
      "Add incoming work to the backlog.",
      "540 jobs require 270 jobs per hour. Three workers meet the arithmetic minimum with no allowance for overhead."
    ],
    "cloud-v06-documentation-ipv4-networks": [
      "A diagram uses 198.51.100.8 for a router. Does seeing it in the diagram justify configuring it as a public production address?",
      "Identify the address block’s purpose.",
      "No. That address belongs to TEST-NET-2, reserved for documentation. A production system needs an appropriate assigned address."
    ],
    "cloud-v05-tcp-connection-termination": [
      "A sender begins at sequence 300, sends 40 bytes, then sends FIN. What cumulative ACK covers everything, assuming 300 labels the first data byte?",
      "Count data and FIN separately.",
      "341. The bytes occupy 300 through 339 and FIN uses 340."
    ],
    "cloud-v07-kubernetes-service-selector": [
      "Two Pods match a selector, but only one is ready. With ordinary readiness filtering, how many are eligible backends?",
      "Check selection and readiness separately.",
      "One. The selector matches both, but only the ready Pod should receive ordinary Service traffic."
    ],
    "cloud-v07-kubernetes-headless-service": [
      "A headless Service returns several addresses and one endpoint later disappears. Should a client assume the first answer remains valid forever?",
      "Consider cached discovery information.",
      "No. Clients need a way to rediscover endpoints when membership changes and handle failed connections."
    ],
    "cloud-v07-cgroup-v2-cpu-controller": [
      "A cgroup may use 200 ms of CPU per 100 ms period. Can it consume the budget before the end of a period?",
      "Add CPU time across simultaneous cores.",
      "Yes. Four fully busy cores can consume 200 ms of CPU in 50 ms of wall time, ignoring burst allowances."
    ],
    "cloud-v07-icmp-time-exceeded": [
      "A packet crosses five routers, each reducing TTL by one. It arrives with 59. What was the starting value?",
      "Reverse the decrements.",
      "64 for this stated path. Without knowing the initial value or path, the observed TTL alone would not determine both."
    ],
    "cloud-v07-kubernetes-replicaset": [
      "A ReplicaSet wants three Pods and owns four active matching Pods. How should reconciliation change the count?",
      "Compare actual and desired state.",
      "Remove one excess replica. The target alone does not specify which individual Pod will remain."
    ],
    "cloud-v05-ssh-host-authentication": [
      "A new host presents a previously unseen SSH host key. Does its appearance in a prompt establish its identity?",
      "Separate observation from verification.",
      "No. Compare the fingerprint with a trusted, independent inventory before accepting the host identity."
    ],
    "cloud-v07-microsoft-intune-device-management": [
      "A policy targets 50 devices. Forty report success, two report failure, and eight have no report. Is the failure rate 20%?",
      "Keep unknown status separate from failure.",
      "Two confirmed failures are 4% of the target population. Eight more devices, or 16%, still need evidence."
    ],
    "advanced-v07-atomic-read-modify-write": [
      "Two workers each reserve four units after both read six available. Does locking only the final write prevent overbooking?",
      "Locate the decision that depends on the read.",
      "No. Each may approve four and commit eight in total. Protect the check and reservation as one operation."
    ],
    "advanced-v07-branch-misprediction": [
      "A one-bit predictor guesses the last outcome. After warmup, how many guesses succeed on a strictly alternating branch?",
      "Compare each outcome to its predecessor.",
      "Zero. Every next outcome differs from the one stored. A repeated outcome would break the pattern."
    ],
    "advanced-v07-cache-associativity": [
      "A cache has 64 lines, four ways per set, and modulo indexing. Do blocks 7 and 23 compete for the same set?",
      "Divide the line count by the ways.",
      "There are 16 sets. Both remainders are 7. The two blocks can coexist because the set has four ways."
    ],
    "advanced-v07-cache-capacity-miss": [
      "A 16-byte load starts 60 bytes into a 64-byte line. How many bytes come from the second line?",
      "Count the remaining bytes in the first line.",
      "Four fit before the boundary. The other twelve require a second line."
    ],
    "advanced-v07-data-level-parallelism": [
      "A vector loop processes 24 values in three full operations. With the same register width, what happens if each value doubles in size?",
      "Track lanes per vector.",
      "Eight lanes become four. Processing all 24 now takes six full operations, assuming suitable instructions."
    ],
    "advanced-v05-exceptions-and-interrupts": [
      "A timer notification occurs during an arithmetic loop. Must that same instruction see it on the next run?",
      "Identify the event source.",
      "No. The timer is asynchronous with respect to the instruction stream. Its arrival can coincide with a different instruction."
    ],
    "advanced-v07-general-purpose-registers": [
      "A fixed-width machine advances by four bytes per straight-line instruction. Starting at 200, which address holds the fifth instruction?",
      "The first instruction is already at 200.",
      "216. Four advances of four bytes separate the first and fifth instructions."
    ],
    "advanced-v07-hardware-multithreading": [
      "A two-core machine exposes two hardware threads per core. Can eight ready software threads all occupy hardware contexts at once?",
      "Count the contexts before counting the tasks.",
      "Four contexts are available. The scheduler must multiplex the software threads, and two contexts on a core share resources."
    ],
    "advanced-isa-microarchitecture": [
      "Two machines execute the same instruction stream at 2 GHz. One averages two cycles per instruction and the other one. What changes?",
      "Hold the instruction count fixed.",
      "The first takes twice as many cycles and twice as much time. Their common instruction set does not prescribe the timing."
    ],
    "advanced-v06-in-order-retirement": [
      "An older instruction writes R1. A younger one writes R1 from independent inputs. What dependency can physical register renaming remove?",
      "Check whether either computation reads the earlier result.",
      "The repeated destination creates an output dependency. Separate physical destinations allow independent execution while retirement preserves the architectural result."
    ],
    "advanced-v07-instruction-decode": [
      "A toy 16-bit instruction uses 4 bits for an opcode and 3 for each of two registers. How many patterns fit in the remaining field?",
      "Subtract the allocated widths.",
      "Six bits remain, so there are 64 patterns. Their signed or unsigned meanings depend on the encoding."
    ],
    "advanced-v05-instruction-level-parallelism": [
      "A machine issues at most two operations per cycle. Six independent one-cycle operations are ready. What is the best possible completion time?",
      "Bound the work by available issue slots.",
      "At least three cycles. Two operations in each of three cycles attain that bound if no other resource constrains them."
    ],
    "advanced-v05-lab-step-through-a-pipeline-hazard": [
      "A consumer needs a result at the start of cycle 4. The producer supplies it at the end of cycle 5. How long must the consumer wait?",
      "Find the earliest usable cycle boundary.",
      "The consumer can start in cycle 6, two cycles later than planned, assuming immediate forwarding then."
    ],
    "advanced-v07-memory-bandwidth": [
      "A link transfers 8 GB in 0.2 seconds, then 2 GB in 0.2 seconds. What was sustained bandwidth over both intervals?",
      "Divide combined data by combined elapsed time.",
      "10 GB over 0.4 seconds gives 25 GB/s. The faster interval alone would suggest 40 GB/s."
    ],
    "advanced-v07-memory-fence": [
      "A worker executes a memory fence while another thread increments the same non-atomic counter without coordination. Is the increment now indivisible?",
      "Separate operation ordering from atomicity.",
      "No. A fence does not turn a read, add and write into one atomic operation. Use appropriate synchronization for all participants."
    ],
    "advanced-v07-micro-operations": [
      "A toy front end produces up to four micro-operations per cycle. Three instructions decode to three each. Can it finish in two cycles?",
      "Compare the output budget with demand.",
      "Nine micro-operations exceed eight available slots. The output limit alone requires at least three cycles."
    ],
    "advanced-v05-privilege-levels": [
      "A program calls a library routine that computes a checksum entirely in user space. Must every function call switch privilege levels?",
      "Distinguish ordinary control transfer from an OS service request.",
      "No. A normal call can stay in user mode. Requesting a protected operation through a system call is a separate step."
    ],
    "advanced-v05-risc-v-base-isa": [
      "A program uses only RV32I instructions on a machine supporting RV32IM. Does the extra extension alone require recompilation?",
      "Identify which instructions the program actually uses.",
      "No. The required base is present. The execution environment and calling convention must still be compatible."
    ],
    "advanced-v05-risc-v-privileged-architecture": [
      "An exception delegates to supervisor mode from user mode. Does this imply that every later exception uses the same handler?",
      "Identify which conditions control trap routing.",
      "No. Routing depends on the specific cause, privilege level and delegation settings."
    ],
    "advanced-v07-speculative-execution": [
      "A predicted branch waits eight cycles to resolve. Independent speculative work finishes after five. Can completion alone justify retiring it?",
      "Check whether the instruction belongs to the selected path.",
      "No. The older unresolved branch can still invalidate the work. Completion and architectural commitment are different events."
    ],
    "advanced-v07-write-back-cache": [
      "A cache evicts three dirty and five clean lines of 64 bytes each. How much data must ordinary dirty writeback transfer?",
      "Count only lines modified since the lower copy was current.",
      "Three times 64 gives 192 bytes, excluding protocol overhead. Clean evictions need no data writeback here."
    ],
    "advanced-v05-raft-commit-rule": [
      "A stable seven-voter Raft cluster has a current-term leader entry on the leader and two followers. How many further copies reach a majority?",
      "Include the leader in the count.",
      "Four copies form a majority. One more follower must replicate the entry before this count can justify commitment."
    ],
    "advanced-v06-cuda-memory-coalescing": [
      "A 32-byte sector model reads 32 adjacent bytes starting at byte offset 4. How many sectors are touched?",
      "Locate the first and last byte.",
      "Offsets 4 through 35 span sectors 0 and 1. Starting at offset 0 instead would fit in one sector."
    ],
    "advanced-cpu-vs-gpu": [
      "A CPU finishes a job in 6 ms. A GPU runs the kernel in 2 ms but needs two 3 ms transfers. Which finishes first without overlap?",
      "Measure the complete path.",
      "The GPU path takes 8 ms. The CPU finishes 2 ms earlier despite the slower compute phase."
    ],
    "advanced-v07-cuda-asynchronous-copy": [
      "A stream queues a 4 ms transfer and then a 7 ms kernel. A second stream must consume that kernel’s output. When can it safely begin?",
      "Place an event after the producer.",
      "With an event dependency and no overhead, the consumer can begin at 11 ms. Separate streams alone do not imply that order."
    ],
    "advanced-v07-cuda-constant-memory": [
      "Four blocks each allocate a 2 KiB shared tile. Can one block use an ordinary shared tile as a global result visible to every block?",
      "Identify the storage scope in the ordinary block model.",
      "No. Each block has its own tile. Write cross-block results to suitable global storage and arrange synchronization."
    ],
    "advanced-v07-cuda-grid": [
      "A one-dimensional grid has eight blocks of 64 threads for 500 outputs. How many threads fail the index bound?",
      "Compare total thread count with output length.",
      "512 threads launch. Indices 500 through 511 are outside the array, so twelve must skip the write."
    ],
    "advanced-v07-cuda-occupancy": [
      "A processor can host 32 warps. Its current blocks occupy 24. Does 75% occupancy mean 75% of peak arithmetic throughput?",
      "Identify what the numerator counts.",
      "No. It counts resident warps. Waiting on data or executing few useful lanes can reduce throughput at that same occupancy."
    ],
    "advanced-v05-cuda-shared-memory": [
      "In a 32-bank model with one word per bank in rotation, threads read distinct words 0, 32 and 64. Do they contend?",
      "Compute the bank number modulo 32.",
      "All three address bank zero. They are different words, so the same-word broadcast exception does not apply."
    ],
    "advanced-v07-cuda-warp": [
      "One whole warp takes the left branch. Another whole warp takes the right branch. Does this alone create within-warp divergence?",
      "Compare decisions inside each warp.",
      "No. Every participating lane agrees within its own warp. Different decisions across warps need not split either warp."
    ],
    "advanced-v07-lab-match-mpi-messages": [
      "Two messages have the same tag and source but arrive in different communicators. Can an ANY_SOURCE receive on the first communicator take the second message?",
      "Identify which field the wildcard relaxes.",
      "No. The source wildcard does not remove the communicator boundary. Only messages in the matching context qualify."
    ],
    "advanced-mpi": [
      "A group lists world ranks 8, 4 and 6 in that order. A message goes to local rank 1. Which world process receives it?",
      "Use zero-based positions in this communicator.",
      "World rank 4 is second in the list. A rank number has meaning only relative to its communicator."
    ],
    "advanced-v07-mpi-allgather": [
      "Five ranks each hold two distinct values. Only rank 3 needs the full list. Which basic collective avoids returning it to everyone?",
      "Count the required recipients.",
      "Gather ten values at root rank 3. Allgather would replicate the list at every rank."
    ],
    "advanced-v05-mpi-allreduce": [
      "Four ranks contribute 7, 2, 9 and 4. Which ranks get 9 under a maximum reduction to rank 1 versus an all-reduction?",
      "Separate the operation from result distribution.",
      "The maximum is 9. Reduce delivers it to rank 1. Allreduce delivers it to each participant."
    ],
    "advanced-v07-mpi-cartesian-topology": [
      "A periodic axis contains six coordinates. Which coordinate lies two positive steps from 5?",
      "Wrap at the axis length.",
      "5 plus 2 is 7. Its remainder modulo six is 1. Coordinates and process ranks need not be identical."
    ],
    "advanced-v07-mpi-derived-datatype": [
      "An MPI vector type selects three blocks of two elements with stride five from offset 0. Which offsets are selected?",
      "Measure stride from block start to block start.",
      "The starts are 0, 5 and 10. The selected elements are 0, 1, 5, 6, 10 and 11."
    ],
    "advanced-v05-mpi-nonblocking-communication": [
      "A nonblocking send completes locally. Can the sender conclude that the receiver has finished processing the message?",
      "Locate the completion guarantee.",
      "No. The send buffer can be reused. Receiver-side processing requires its own evidence or acknowledgment."
    ],
    "advanced-v07-mpi-barrier": [
      "Four workers all arrive at a barrier at 10 ms. Does that prove the preceding work was free of data races?",
      "Identify what the barrier establishes.",
      "No. It coordinates the phase boundary. Concurrent conflicting accesses before arrival may still have occurred."
    ],
    "advanced-v07-slurm-job": [
      "An allocation lasts 30 minutes on eight reserved CPU slots. A step occupies only two slots for that interval. What fraction of reserved slot-time did it occupy?",
      "Compare equal time intervals.",
      "60 of 240 slot-minutes gives 25%. This measures assigned slots, not processor utilization."
    ],
    "advanced-v07-slurm-sbatch": [
      "A batch submission returns a job number immediately. Has the program completed?",
      "Locate submission on the job timeline.",
      "No. The scheduler accepted the submission. Check the eventual job state, step exit status and output before claiming completion."
    ],
    "advanced-v07-anonymous-memory": [
      "A model has free runs of three and four pages separated by movable pages. A request needs six contiguous pages. Is the total free count sufficient by itself?",
      "Compare the largest run with the request.",
      "No. Seven pages are free but no run is long enough. Compaction could help if enough intervening pages can move."
    ],
    "advanced-v07-dirty-page": [
      "A file cache has four dirty pages. A process rewrites the same dirty page ten times before any writeback. How many pages are dirty?",
      "Count distinct modified pages.",
      "Four. Repeated writes to one page do not create additional dirty pages in this model."
    ],
    "advanced-prefetching": [
      "A loop reads the same counter at every iteration and visits adjacent array entries once. Which accesses illustrate each type of locality?",
      "Separate repeated addresses from neighboring addresses.",
      "The counter shows temporal reuse. Consecutive array entries show spatial locality."
    ],
    "advanced-v05-huge-pages": [
      "A TLB holds 64 translations. How much memory could it cover with 4 KiB pages and with 2 MiB pages?",
      "Multiply entries by the size of one mapped page.",
      "64 small pages cover 256 KiB. The same number of large pages cover 128 MiB, assuming distinct mappings of one size."
    ],
    "advanced-v07-lab-explore-the-roofline-bound": [
      "A machine delivers up to 400 GFLOP/s and 50 GB/s. At what arithmetic intensity do its two ideal bounds meet?",
      "Set the bandwidth times intensity equal to peak compute.",
      "400 divided by 50 gives 8 FLOP per byte. Increasing intensity above that point cannot raise the ideal compute ceiling."
    ],
    "advanced-v07-lab-schedule-tasks-round-robin": [
      "A round-robin queue holds five ready jobs. Each uses a full 3 ms quantum. How long between one job’s turn ending and its next turn starting?",
      "Count the other jobs in one rotation.",
      "Four other turns take 12 ms, ignoring overhead, arrivals and blocking."
    ],
    "advanced-v07-lab-translate-a-virtual-address": [
      "Two virtual pages map to physical frame 20. Both references use offset 12. Are the physical bytes distinct?",
      "Compare the frame number and page offset.",
      "No. Equal frame numbers and equal offsets identify the same physical byte despite different virtual addresses."
    ],
    "advanced-numa": [
      "A workload moves 30 of its 100 serial reads from 150 ns remote memory to 90 ns local memory. What time does that save?",
      "Find the saving per migrated read.",
      "Each saves 60 ns. Across thirty reads that is 1800 ns or 1.8 microseconds, assuming unchanged overhead."
    ],
    "advanced-v07-page-fault": [
      "A child writes ten times to the same ordinary copy-on-write page while its parent retains the original. How many private copies does the child need?",
      "Track whether the page is still shared after the first write.",
      "One. After the initial copy, later writes can modify the child’s own page without another copy."
    ],
    "advanced-v05-load-imbalance": [
      "A loop has 32 iterations and a dynamic chunk size of four. How many chunks are handed out, and must each of four workers receive two?",
      "Separate chunk count from scheduling order.",
      "There are eight chunks. Workers request more when ready, so two each is possible but not guaranteed."
    ],
    "advanced-v07-openmp-atomic-operation": [
      "A shared sum and a shared count must be read together as one consistent snapshot. Is making each update separately atomic sufficient?",
      "Consider a read between the two updates.",
      "No. A reader can see a new sum and an old count. Use a consistent protocol protecting the pair for readers and writers."
    ],
    "advanced-v07-openmp-parallel-region": [
      "A rectangular loop visits five rows of three cells. Three workers divide the collapsed iterations equally. How many cells are assigned per worker?",
      "Flatten the iteration space first.",
      "Fifteen cells give five per worker. Equal cell counts need not imply equal processing times."
    ],
    "advanced-v07-openmp-private-variable": [
      "A loop has logical indices 0 through 7 and assigns x = 2i in each iteration. With lastprivate(x), what value is copied out if iteration 2 finishes last in real time?",
      "Look at sequential loop order.",
      "14. Logical iteration 7 determines the value even when another worker finishes later."
    ],
    "advanced-v07-openmp-task": [
      "A task takes 5 ms. Its two dependent tasks take 6 and 4 ms and can overlap. What is the earliest finish with two workers?",
      "Follow the longer dependent path.",
      "Both children can start at 5 ms. The longer finishes at 11 ms. Adding all three times would assume no overlap."
    ],
    "advanced-v07-bell-state": [
      "A pair prepared in (∣00⟩ + ∣11⟩)/√2 yields a first-bit result of 1. What is the second result in the same computational basis?",
      "Keep only terms compatible with the observation.",
      "Only the 11 term remains. The second result is 1 in this ideal model even though the first was random."
    ],
    "advanced-v07-computational-basis-measurement": [
      "An ideal qubit gives outcome 1 with probability 0.2. How many ones should 500 independent shots yield on average?",
      "Multiply probability by trials.",
      "The expectation is 100. A particular experiment can give more or fewer without contradicting the model."
    ],
    "advanced-v05-global-phase": [
      "Both amplitudes of a normalized state are multiplied by −1. Has their relative phase changed?",
      "Compare their ratio before and after.",
      "No. Both gain the same phase. A common phase does not change the interference pattern of that state."
    ],
    "advanced-v07-quantum-circuit": [
      "Two disjoint pairs of qubits each need a two-qubit gate. A third gate uses one output from each pair. What is the ideal depth?",
      "Draw dependencies between the gates.",
      "The first pair of gates can run together and the third follows them. The depth is two unit-time layers."
    ],
    "cyber-v06-authorization-deny-by-default": [
      "A reviewer can read a draft but has no grant to publish it. May the publishing service infer permission from that read?",
      "Identify the requested action as well as the object.",
      "No. The service must check publication separately. A read grant covers a different action."
    ],
    "cyber-v06-contextual-output-encoding": [
      "A dashboard prints a user-supplied description as plain text. Is an HTML template parser needed to display it?",
      "Find a rendering method that treats the entire value as data.",
      "No. A text node or textContent displays a plain string without treating its characters as HTML instructions."
    ],
    "cyber-v08-deep-dive-ssrf-url-validation": [
      "A reporting service needs data from a fixed set of partners. Should its request form accept an unrestricted destination URL?",
      "Identify what the user actually needs to choose.",
      "Offer approved partner IDs and resolve them to controlled destinations on the server. Keep outbound access restricted to those services."
    ],
    "cyber-v08-deep-dive-secret-rotation": [
      "One shared service secret has five consumers. Four have switched to its replacement. Is rotation complete?",
      "Account for both active dependencies and retirement.",
      "No. Confirm the last migration, retire the old secret and verify that all consumers still operate."
    ],
    "cyber-v06-session-identifiers": [
      "A session starts at 09:00 with a 60-minute absolute limit. The last action is at 09:58. Can activity alone keep that session valid until 10:10?",
      "Compare the absolute clock with the activity clock.",
      "No. The absolute deadline remains 10:00. Continued use requires a fresh authenticated session under the stated policy."
    ],
    "cyber-v08-deep-dive-zero-trust-authentication-and-authorization": [
      "A device moves from the office to a home network while viewing a report. Does its former location authorize another download?",
      "Check which facts the decision needs now.",
      "No. Reevaluate the current device, user, resource and applicable policy. A prior network location alone grants no continuing entitlement."
    ],
    "cyber-v08-deep-dive-zero-trust-policy-administrator": [
      "A policy engine records a deny, yet an audit cannot determine whether the resource received the request. Which record is missing?",
      "Separate the decision from its enforcement.",
      "Look for the matching enforcement event. A decision log alone cannot demonstrate what the enforcement point actually did."
    ],
    "cyber-v06-security-control-families": [
      "An inventory lists a logging policy but no examples of captured events. What would better demonstrate operation?",
      "Choose an observed event and a corresponding record.",
      "Trace a known approved test event to its timestamped audit entry. This tests operation for the sample without establishing universal coverage."
    ],
    "cyber-v06-cybersecurity-govern-function": [
      "A team tracks restoration time but has no agreed target or owner. What governance decision is missing?",
      "Ask who can decide whether the observed delay is acceptable.",
      "Assign an accountable owner and agree on tolerance and escalation criteria. A measurement alone cannot decide acceptable risk."
    ],
    "cyber-v08-deep-dive-csf-organizational-profile": [
      "A target profile contains six desired outcomes. Four already have current evidence. Do the two gaps alone determine an implementation tier?",
      "Distinguish outcome gaps from organizational practice.",
      "No. The gaps identify work on outcomes. Tier selection also requires evidence about how risk decisions are managed."
    ],
    "cyber-v06-authenticator-assurance-levels": [
      "A reviewer sees a successful login but no record of the authentication method used. Can they verify a required assurance level?",
      "Compare the evidence with the policy requirements.",
      "No. Obtain the authentication event’s assurance information and compare it with the required level. Success alone is insufficient."
    ],
    "cyber-nist-passwords": [
      "Two proposed passwords satisfy the same length rule. Only one is on the service’s blocked list. Does length settle the decision?",
      "Apply both policy checks.",
      "No. Reject the blocked choice. The other still needs to meet any remaining requirements."
    ],
    "cyber-v08-evidence-lab-authentication-factor": [
      "A physical key and a memorized PIN are both verified for a sign-in. How many factor categories are represented?",
      "Identify what the user must possess and know.",
      "Two. The key supplies possession and the PIN supplies knowledge, assuming both are actually required and checked."
    ],
    "cyber-v08-deep-dive-protected-authentication-channel": [
      "A reviewer sees an authenticator tied to a particular service name. What evidence would distinguish that property from single-use codes?",
      "Ask what the authenticator verifies before approving.",
      "Look for verified binding to the intended service. Expiration and single use address different concerns and alone cannot show that binding."
    ],
    "cyber-v06-least-privilege": [
      "A temporary assignment ends Friday. The role still appears in Monday’s access report. What should an access review establish?",
      "Compare the current grant against the approved duration.",
      "Confirm any extension or revoke the expired assignment. Record the actual change and check that the effective permissions match."
    ],
    "cyber-oauth": [
      "A client exchanges a code but cannot present the original verifier for a flow requiring PKCE. Should the authorization server issue the token?",
      "Identify the value bound to the authorization request.",
      "No. The required verification step is missing. Restart the authorized flow with a fresh verifier and challenge."
    ],
    "cyber-pki": [
      "A certificate matches the service name but expired yesterday. Should the client accept it on the basis of that match?",
      "Check identity and validity independently.",
      "No. The date is outside the certificate’s validity period. Renew it and verify the replacement through the normal trust checks."
    ],
    "cyber-password-storage": [
      "A system stores password verifiers. Should its support dashboard ever show the password a user originally entered?",
      "Identify what routine verification requires.",
      "No. Support should use approved account recovery. The stored verifier should support checking a submitted password without retaining readable passwords."
    ],
    "cyber-v06-lab-build-a-risk-matrix": [
      "A team rates one event likely with minor impact and another rare with severe impact. Can the labels alone settle which to address first?",
      "Look for a decision rule.",
      "No. Apply the organization’s agreed matrix and impact thresholds. Record the underlying evidence and any uncertainty around both ratings."
    ],
    "cyber-v08-deep-dive-ransomware-backups": [
      "A backup completes in 10 minutes but a clean restore takes 95 minutes against a one-hour target. Did the test meet the target?",
      "Identify which interval the objective measures.",
      "Recovery exceeds the target by 35 minutes. Backup duration does not demonstrate recovery speed."
    ],
    "cyber-cve-cvss": [
      "A team closes an advisory after updating 18 of 20 affected assets. What evidence is still missing?",
      "Reconcile the original affected population.",
      "Two assets lack a confirmed outcome. Obtain remediation evidence or document their approved disposition before claiming full coverage."
    ],
    "cyber-v08-deep-dive-threat-modeling": [
      "A reporting feature moves employee data to a new service. Where should a design review add a trust boundary?",
      "Trace where control over the data changes hands.",
      "Mark the handoff to the receiving service. Document which fields cross, who may receive them and how the receiving side enforces access."
    ],
    "leadership-v06-incident-response-governance": [
      "An incident review finds that recovery owners were unavailable. Is a revised contact list enough evidence that the handoff works?",
      "Distinguish a documented plan from a tested plan.",
      "No. Exercise the backup handoff, record acknowledgment time and compare it with the response objective."
    ],
    "leadership-v08-deep-dive-supply-chain-cybersecurity-risk": [
      "A supplier delegates processing to a new subcontractor. Can last year’s review of the supplier alone cover this change?",
      "Locate the new dependency.",
      "No. Identify the subcontractor’s access and obligations, then assess whether existing controls and recovery commitments still cover the new path."
    ],
    "leadership-v06-incident-command": [
      "One responder is both coordinating a major outage and investigating a failing dependency. Status updates begin slipping. How could the team separate the work?",
      "Identify which responsibilities compete for attention.",
      "Assign a technical lead to coordinate diagnosis and a communications owner to publish updates while the incident lead retains decision authority."
    ],
    "leadership-v06-blameless-postmortems": [
      "A review says an operator chose the wrong region. Which change would address the risk of a repeat, and how could it be tested?",
      "Find a safeguard at the point of selection.",
      "Show the target region and require confirmation for consequential changes. Run a rehearsal with similar region labels and record mismatches caught before execution."
    ],
    "leadership-lab-postmortem": [
      "A service recovered at 12:20. An alert cleared at 12:24 and the incident closed at 12:40. Which time marks recovery for users?",
      "Separate observed service restoration from administrative events.",
      "12:20, given the stated observation. Alert clearance lagged by four minutes and closure by twenty."
    ],
    "leadership-v06-lab-identify-and-reduce-toil": [
      "Automation saves 15 minutes on each of 12 weekly tasks but needs one hour of maintenance each week. How long to recover ten hours of setup?",
      "Use net recurring savings.",
      "The gross saving is three hours weekly. Subtracting one leaves two, so setup pays back after five weeks."
    ],
    "leadership-v06-symptom-based-alerting": [
      "A service returns HTTP 200 immediately, but completed reports now arrive an hour late. Which alert reflects the user’s experience?",
      "Identify the outcome users wait for.",
      "Monitor report delivery delay or the fraction delivered by deadline. A successful submission response measures only the start of the workflow."
    ],
    "software-database-indexes": [
      "A table stores a million rows but has only two equally frequent status values. Will an index on status always speed a query returning every open row?",
      "Estimate how much of the table the query needs.",
      "No. Reading about half the rows through the index may cost more than scanning the table. Compare plans and representative timings."
    ],
    "software-acid": [
      "Two related inserts succeed inside one transaction. The client rolls the transaction back before committing. Which inserted rows should remain?",
      "Use the transaction boundary.",
      "Neither insert should remain. Their statement success did not make the transaction durable."
    ],
    "software-v06-postgresql-explain": [
      "A plan estimates 10 rows but the measured step returns 1000 in one execution. How large is the underestimate?",
      "Compare rows on the same per-execution basis.",
      "The actual count is 100 times the estimate. Investigate statistics and selectivity before changing the plan."
    ],
    "software-v06-sql-query-tables-and-joins": [
      "Two orders match a customer’s ID and a second customer has no orders. How many rows result from a left join starting with customers?",
      "Count matches, then preserve unmatched left rows.",
      "Three. The first customer contributes two matches. The second contributes one row with null order fields."
    ],
    "software-v08-deep-dive-postgresql-mvcc": [
      "An older snapshot still needs a row version that a newer transaction has updated. Why can cleanup be delayed?",
      "Check whether a reader can still see the old version.",
      "Removing the earlier version too soon would break the older reader’s view. Reclamation must wait until that version is no longer needed."
    ],
    "software-v08-deep-dive-recursive-with-query": [
      "A recursive query begins at 2 and adds 2 whenever the current value is below 7. Which values appear?",
      "Test the condition on the current row before generating its successor.",
      "2, 4, 6 and 8. The row at 6 produces 8. The next test stops the recursion."
    ],
    "software-v08-deep-dive-postgresql-arrays": [
      "A one-dimensional PostgreSQL array has lower bound 0 and upper bound 4. How many elements does it contain?",
      "Include both bounds.",
      "Five. Subtract the lower bound from the upper and add one. The upper bound alone is not the length."
    ],
    "software-isolation": [
      "A PostgreSQL transaction at Read Committed runs the same query twice. Another transaction commits a new matching row between them. Can the count change?",
      "Identify when the second snapshot is obtained.",
      "Yes. Each statement can see a newer committed snapshot. A repeated query may therefore see the additional row."
    ],
    "software-v08-evidence-lab-git-branch": [
      "Two Git branches point to the same commit. One branch receives a new commit with no merge. Where does the other branch point?",
      "Distinguish a branch reference from the commit object.",
      "It still points to the original commit. Advancing one branch does not move a different branch name."
    ],
    "software-git-merge-rebase": [
      "A feature branch is directly ahead of an unchanged main branch. Can main incorporate it without a new merge commit?",
      "Check ancestry before choosing a merge strategy.",
      "Yes. A fast-forward can move main to the feature tip because its existing commit is already an ancestor."
    ],
    "software-v08-evidence-lab-git-fetch": [
      "An ordinary fetch updates origin/main. Does the file currently open on a local feature branch necessarily change?",
      "Distinguish remote-tracking references from the working tree.",
      "No. Fetch records remote history. Incorporating it into the checked-out branch is a separate action."
    ],
    "software-v08-deep-dive-git-reset": [
      "A published change must be undone while preserving shared history. What does a revert add?",
      "Think about the direction in which history should move.",
      "A new commit that reverses the relevant changes. The original remains in history, so collaborators can see both decisions."
    ],
    "software-v08-deep-dive-git-reflog": [
      "After a local branch moves, can a recent reflog entry identify its former tip even if no branch now names that commit?",
      "Look for changes to the local reference.",
      "Yes, while the entry and object remain available. A local reflog is temporary and should not be treated as a shared backup."
    ],
    "software-v08-deep-dive-git-stash": [
      "A developer applies a saved stash successfully. Is the stash entry necessarily removed?",
      "Compare applying with popping.",
      "An ordinary stash apply keeps the entry. A successful pop also removes it."
    ],
    "software-v08-deep-dive-git-worktree": [
      "A repository has two linked worktrees with different uncommitted edits. Do their staging areas have to match?",
      "Identify state held per worktree.",
      "No. Each has its own index and working files while sharing repository objects."
    ],
    "software-v06-python-dictionaries": [
      "What does a Python dictionary comprehension mapping n to n² produce from 2, 3, 2?",
      "Trace one assignment per input.",
      "The result maps 2 to 4 and 3 to 9. Repeating 2 writes the same key again without adding a third entry."
    ],
    "software-v08-evidence-lab-python-coroutine-functions": [
      "A coroutine object is created but never awaited or scheduled. Has its body run just because the function was called?",
      "Distinguish creating a coroutine from running it.",
      "No. Calling the async function creates the coroutine. Awaiting it or scheduling it as a task enables execution."
    ],
    "software-v06-python-mutable-and-immutable-types": [
      "Two shallow copies of a list share one nested list. A value is appended to that nested list through one copy. What does the other see?",
      "Track the inner object’s identity.",
      "Both copies see the appended value. Copying the outer list did not copy the nested list."
    ],
    "software-v06-python-sets": [
      "A set holds 2, 4 and 6. Another holds 4, 6 and 8. How many values are in their union and intersection?",
      "Count shared values once.",
      "The union has four values, 2, 4, 6 and 8. The intersection contains just 4 and 6."
    ],
    "software-v08-deep-dive-python-generators-and-yield": [
      "A generator yields 1, 2 and 3. After one next call, what does converting the same generator to a list return?",
      "Start from its current position.",
      "The list is [2, 3]. The first value was already consumed and the iterator resumes after that yield."
    ],
    "software-v08-deep-dive-python-exception-chaining": [
      "A higher-level exception is raised explicitly from a lower-level failure. Which attribute links to the original cause?",
      "Distinguish an explicit cause from implicit context.",
      "The new exception’s __cause__ points to the original exception. The higher-level message can describe what the caller was trying to do."
    ],
    "software-v08-deep-dive-python-modules": [
      "A module prints a startup line at import. Two ordinary imports use the same fully qualified name in one interpreter. How many startup lines normally appear?",
      "Check the module cache after the first import.",
      "One. The second import normally reuses the loaded module unless it was removed or explicitly reloaded."
    ],
    "software-stack-heap": [
      "A function returns a reference to a newly allocated object. Must that object disappear when the function’s stack frame exits?",
      "Trace reachability from the caller.",
      "No. In a tracing runtime, the returned reference can keep the heap object reachable after the frame is gone."
    ],
    "math-v08-deep-dive-derivative": [
      "A disk’s area is A(r) = πr². Near a radius of 3 cm, how much area does a 0.01 cm increase add to first order?",
      "Multiply the local slope by the small change.",
      "A′(3) = 6π cm, so the increase is about 0.06π cm². The exact increase adds another 0.0001π cm²."
    ],
    "math-v08-deep-dive-fundamental-theorem-of-calculus": [
      "A(x) accumulates 2t from t = 1 to t = x². What is A′(2)?",
      "Account for the speed of the moving upper bound.",
      "The integrand at x² is 2x². Multiplying by 2x gives 4x³, which equals 32 at x = 2."
    ],
    "math-v08-deep-dive-implicit-differentiation": [
      "The curve x² + xy + y² = 7 passes through (1, 2). What is its slope there?",
      "Differentiate xy with the product rule.",
      "2x + y + xy′ + 2yy′ = 0. At the given point 4 + 5y′ = 0, so y′ = −4/5."
    ],
    "math-v08-deep-dive-local-extrema": [
      "Does f(x) = −x⁴ have a local extremum at zero even though f″(0) = 0?",
      "Compare values on both sides.",
      "Yes. Nearby nonzero inputs give negative values while f(0) = 0. This is a strict maximum. The second derivative test alone is inconclusive."
    ],
    "math-v08-deep-dive-mean-value-theorem": [
      "The function f(x) = abs(x) has equal values at −1 and 1. Must some interior derivative equal zero?",
      "Check differentiability at the corner.",
      "No. The derivative jumps from −1 to 1 and is undefined at zero. The differentiability hypothesis fails."
    ],
    "math-v08-deep-dive-quotient-rule": [
      "What is the derivative of (x² + 1)/x at x = 2?",
      "Simplify the ratio first as a check.",
      "The quotient rule yields (2x² − x² − 1)/x² = 1 − 1/x². At 2 this is 3/4, matching the derivative of x + 1/x."
    ],
    "math-v08-deep-dive-substitution-rule": [
      "Integrate 3x²(1 + x³)² from 0 to 1.",
      "Use u = 1 + x³ and change both endpoints.",
      "du = 3x² dx. The new integral of u² runs from 1 to 2 and equals (8 − 1)/3 = 7/3."
    ],
    "math-v06-definite-integrals": [
      "A pump’s flow increases linearly from 2 to 8 L/min over three minutes. How much liquid enters?",
      "Use the area of a trapezoid.",
      "The mean flow is (2 + 8)/2 = 5 L/min. Multiplying by three minutes gives 15 L."
    ],
    "math-v08-evidence-lab-limit": [
      "A function equals −1 for negative x and 1 for positive x. Can choosing its value at zero create a two-sided limit there?",
      "Compare the two one-sided limits.",
      "No. The left side approaches −1 and the right side approaches 1. A single assigned value cannot remove that jump."
    ],
    "math-v08-evidence-lab-product-rule": [
      "A quantity is f(t) = t² sin(t). What is its rate of change at t = π radians?",
      "Keep a term for each changing factor.",
      "f′(t) = 2t sin(t) + t² cos(t). At π the first term vanishes and the second is −π²."
    ],
    "math-v08-evidence-lab-related-rates": [
      "A cube’s side grows at 0.5 cm/s. How fast is its volume changing when the side is 4 cm?",
      "Differentiate V = s³ with respect to time.",
      "dV/dt = 3s² ds/dt. Substitution gives 3 × 16 × 0.5 = 24 cm³/s."
    ],
    "math-v06-lab-test-linear-independence": [
      "Could the vectors (1, 0), (0, 1) and (0, 0) be independent?",
      "Try putting a nonzero coefficient on just the zero vector.",
      "No. Coefficients 0, 0 and 1 produce the zero vector without all being zero."
    ],
    "math-v08-deep-dive-linear-combination": [
      "Which combination of (1, 1) and (1, −1) gives (6, 2)?",
      "Write one equation per coordinate.",
      "a + b = 6 and a − b = 2. Adding gives a = 4 and then b = 2. The result is (4, 4) + (2, −2)."
    ],
    "math-v08-deep-dive-matrix-inverse": [
      "A sensor reports (x + 2y, 2x + 4y). Can an inverse uniquely recover every input?",
      "Compare the two output equations.",
      "No. The second value is always twice the first. Inputs (2, 0) and (0, 1) both produce (2, 4)."
    ],
    "math-v08-deep-dive-matrix-rank": [
      "A matrix has five columns but only three rows. Can its five columns be linearly independent?",
      "Bound the number of pivots.",
      "There are at most three pivots. Rank is at most three, so five independent columns are impossible."
    ],
    "math-v08-deep-dive-vector": [
      "A boat moves east at 4 m/s relative to water flowing south at 3 m/s. What is its ground speed?",
      "Combine perpendicular velocity components before taking the magnitude.",
      "The east–north vector is (4, −3) m/s. Its length is √(16 + 9) = 5 m/s."
    ],
    "math-v08-deep-dive-vector-norm": [
      "A vector (−6, 8) is divided by its Euclidean norm. What result should you get and how can you check it?",
      "Calculate the length before dividing each component.",
      "The length is 10. The normalized vector (−0.6, 0.8) has squared length 0.36 + 0.64 = 1."
    ],
    "advanced-v07-openmp-nowait-clause": [
      "Two consecutive OpenMP loops write entirely separate arrays and share no intermediate results. What can nowait change at the end of the first loop?",
      "Find the synchronization point, then check dependencies.",
      "A worker can begin its next work before all others finish the first loop. Removing the wait does not remove any later synchronization the program still requires."
    ],
    "cyber-v08-deep-dive-authenticator-lifecycle": [
      "A user enrolls a replacement authenticator. Does successful enrollment prove the previous authenticator has been retired?",
      "Look for a distinct lifecycle event.",
      "No. Verify that the previous binding was revoked and record the change. Enrollment alone can leave both authenticators active."
    ],
    "cloud-v05-logical-volume-management-snapshots": [
      "A classic snapshot preserves 40 distinct changed chunks of 64 KiB each. What minimum data space is needed before metadata?",
      "Count distinct chunks rather than write calls.",
      "40 × 64 KiB = 2560 KiB, or 2.5 MiB. Rewriting an already preserved chunk need not save another original copy."
    ],
    "advanced-v05-write-combining": [
      "A model combines writes within aligned 64-byte blocks. A contiguous 32-byte write begins at offset 48. Can one block contain it?",
      "Mark the next 64-byte boundary.",
      "No. Sixteen bytes land in the first block and sixteen in the second. Alignment can matter even for a short write."
    ],
  };
  const applications = new Map();
  for (const app of window.LearnApplications || []) {
    const pair=Object.keys(app.connections).map(id=>variations[id]).find(Boolean);
    const variation=pair && {question:pair[0],hint:pair[1],answer:pair[2]};
    for (const [id, focus] of Object.entries(app.connections)) {
      applications.set(id,{...app,focus,variation,lessonId:id});
    }
  }
  const application = l => applications.get(parent(l).id);
  const topicVideo = l => videos[parent(l).id] || application(l)?.video;
  const source = l => l.verifiedClaims?.[0] || l.takeaway;
  // Each practice format uses the actual source case. The source, inherited
  // claim and activity keep their separate identities and progress records.
  const prompts = {
    'Practical Lab':'Reproduce the example on paper. Change one input and predict what you would observe before checking the rule.',
    'Troubleshooting Lab':'Suppose the example gives an unexpected result. Name two possible causes and one observation that separates them.',
    'Evidence Verification Lab':'Find a sentence in the linked source that supports the example. Which part still depends on an assumption?',
    'Teach-Back Lab':'Explain the example to a beginner. Give them one question that would distinguish understanding from guessing.',
    'Failure Analysis Lab':'Remove one prerequisite. What would fail first, and what would you record to check your prediction?',
    'Decision Lab':'Choose a method and explain the detail that makes it appropriate. Which change would lead you to choose another method?',
    'Worked Example':'Solve the problem one line at a time. Underline the step where the rule determines the result.',
    'Scenario Analysis':'Sort the details into observations, assumptions and conclusions. Which conclusion is most sensitive to a missing fact?',
    'Recall Drill':'Read the case once. Look away and reconstruct the key fact and one condition that matters.',
    'Misconception Clinic':'Give a plausible wrong explanation for the result. Point to the detail that rules it out.',
    'Design Review':'Choose an approach to this problem. Describe a constraint that would make another approach preferable.',
    'Quick Reference':'Condense the example into a three-line reference with the condition, the rule and a check.',
    'Configuration Lab':'List the starting conditions. Sketch how altering one of them would affect the outcome.',
    'Retrieval Ladder':'Recall the term, then its meaning, then the example. Which step first required a hint?',
    'Worked Walkthrough':'Annotate each step with what you already know and the inference it permits.',
    'Diagnostic Lab':'Pick the first observation you would collect to confirm the explanation. What result would lead you elsewhere?',
    'Explain-Back Challenge':'Restate the case in everyday language. Reintroduce each technical term and explain what precision it adds.',
    'Compare & Contrast':'Construct a closely related example where one assumption differs. Which conclusions still hold in both?',
    'Trace Lab':'Trace the chain from the initial conditions to the outcome. Mark each point where you rely on the source.',
    'Scenario Brief':'Summarize the situation and its most important constraint in two sentences. Name one unanswered question.',
    'Mistake Hunt':'Change one detail so the original conclusion no longer follows. Show how a reader could catch that mistake.',
    'Fault-Isolation Lab':'Divide the example into two stages. What evidence would localize an incorrect result to just one of them?',
    'Design Critique':'Find the strongest assumption in this example. Suggest a small change that reduces dependence on it.',
    'Evidence Reading':'Locate the passage behind the rule. Identify a qualifying word and explain how it narrows the conclusion.',
    'Prediction Lab':'Before looking at the explanation, change one input and predict a result. What observation could overturn it?',
    'Field Note':'Record what someone could directly observe. Put your interpretation on a separate line and name what is missing.',
    'Flash Review':'Hide the example. Recall one concrete detail, then explain how that detail connects to the rule.',
    'Counterexample Lab':'Make a broader claim than the case supports. Construct a second case that breaks that broader claim.',
    'Transfer Challenge':'Move the example to another setting. Identify the one condition you must keep for the reasoning to transfer.',
    'Reasoning Check':'Work backward from the conclusion. Which earlier detail makes the biggest difference to the argument?',
    'Measurement Lab':'Choose one observable quantity or event. Specify a baseline and what change would support your interpretation.',
    'Decision Brief':'Recommend a next step in one sentence. Include the evidence for it and the uncertainty that remains.',
    'Concept Connection':'Connect this case to a second idea you know. Which detail matters for both, and where does the connection end?',
    'Runbook Lab':'Write the first three steps for someone checking this case on paper. Name a condition that would tell them to stop and revisit an assumption.',
    'Exam-Style Practice':'Explain the outcome without notes. Award one point each for the rule, its application and a stated limitation.',
    'Confidence Calibration':'Estimate your confidence before explaining the case. Check the source and name the detail that most changed your estimate.',
    'Verification Lab':'Specify what would count as a successful independent check. Name a result that would leave the question open.',
    'Recovery Lab':'Assume a step was missed. Identify the last reliable observation and how to confirm the reasoning from there.',
    'Boundary-Condition Lab':'Find a limiting case where a condition just stops holding. What can you still conclude at that boundary?',
    'Transfer Lab':'Use a new set of conditions, keep the same rule and work out the expected result. Compare both cases.',
    'Checklist Lab':'Turn the example into three yes-or-no checks. For each one, say what evidence would justify a yes.',
    'Decision-Matrix Lab':'Compare two possible approaches using two criteria. Does your choice change if you reverse the priority of the criteria?',
    'Concept-Mapping Lab':'Draw the key ideas as nodes. Label each connection with the relationship the example illustrates.',
    'Hypothesis Lab':'Propose two explanations for the observation and a predicted result that would favor one of them.'
  };
  // Each format asks for a different kind of work. The criterion is
  // shown with the solution only after a learner makes a prediction.
  const criteria = {
    'Practical Lab':'Keep a baseline and a changed result. Mark the single input that differs.',
    'Troubleshooting Lab':'A useful observation must predict different results for the two causes.',
    'Evidence Verification Lab':'Identify the exact supporting passage and mark the point where your inference begins.',
    'Teach-Back Lab':'Try your question with a wrong answer. A learner should have to explain a detail to correct it.',
    'Failure Analysis Lab':'Identify the earliest broken assumption and the first observable consequence separately.',
    'Decision Lab':'State a reversal condition specific enough that another reader would know when to switch.',
    'Worked Example':'Check each step against the original inputs. A correct final line can hide a wrong intermediate step.',
    'Scenario Analysis':'Label each premise as given or assumed. Test whether dropping the weakest premise changes the conclusion.',
    'Recall Drill':'Compare the condition you remembered with the one in the solution. Count omitted qualifiers as a miss.',
    'Misconception Clinic':'Correct the earliest wrong inference and show how it changes the result.',
    'Design Review':'State the tradeoff in both directions. Explain why the alternative loses under the original conditions.',
    'Quick Reference':'A reader should be able to tell when to apply the rule and how to detect a bad result.',
    'Configuration Lab':'Keep the starting settings beside your modified settings so the comparison can be repeated.',
    'Retrieval Ladder':'Mark the first item you could not reconstruct. Retry that item with the notes closed.',
    'Worked Walkthrough':'Make the source of each intermediate value or inference visible.',
    'Diagnostic Lab':'Describe a possible observation that rules out your initial explanation.',
    'Explain-Back Challenge':'Check whether the everyday wording lost an important restriction on the result.',
    'Compare & Contrast':'Hold everything except the chosen assumption fixed. List both the invariant and the changed conclusion.',
    'Trace Lab':'A second reader should be able to reproduce the sequence without guessing any intermediate state.',
    'Scenario Brief':'Identify the constraint that matters most and the missing fact that would help resolve the case.',
    'Mistake Hunt':'Locate the first inconsistent step and name the check that exposes it.',
    'Fault-Isolation Lab':'Show how an intermediate observation directs the investigation toward one stage or the other.',
    'Design Critique':'Explain what evidence would show that your revision reduced reliance on the assumption.',
    'Evidence Reading':'Restore the qualifier to your paraphrase. Show how omitting it changes the claim.',
    'Prediction Lab':'Keep your prediction visible and record any difference from the observed or calculated result.',
    'Field Note':'Someone with the same evidence should be able to verify the observation even if they disagree with the interpretation.',
    'Flash Review':'Connect a recalled detail to the outcome using one explicit reasoning step.',
    'Counterexample Lab':'Check that the counterexample satisfies the broader premise while breaking its claimed consequence.',
    'Transfer Challenge':'Map the same rule to both settings and name one detail that cannot transfer.',
    'Reasoning Check':'Trace the result back to a specific piece of evidence. Replace it and reassess the conclusion.',
    'Measurement Lab':'Specify a unit or an observable event, a baseline and a decision threshold.',
    'Decision Brief':'Keep the recommendation distinct from its supporting evidence and the remaining uncertainty.',
    'Concept Connection':'Explain a shared condition and a limit beyond which the analogy would mislead.',
    'Runbook Lab':'A reader should know what to check, how to recognize success and exactly when to stop.',
    'Exam-Style Practice':'Give each point only for a written step. Rework any missing part without the solution.',
    'Confidence Calibration':'Compare your confidence with the reasoning you actually supplied. Name the cue you overlooked.',
    'Verification Lab':'Use a check that can disagree with your first method. Explain what a disagreement would mean.',
    'Recovery Lab':'Repeat the first questionable step from a known state and verify the recovered result.',
    'Boundary-Condition Lab':'Show the outcomes on either side of the boundary. Treat equality explicitly if it matters.',
    'Transfer Lab':'Show the original and changed results side by side and name what stayed fixed.',
    'Checklist Lab':'Each item needs a clear pass condition and a source of evidence.',
    'Decision-Matrix Lab':'Name the criterion that would have to matter more for the alternative to win.',
    'Concept-Mapping Lab':'Read each labeled link as a sentence. Check that the direction of each relationship is correct.',
    'Hypothesis Lab':'Choose a test whose predicted outcomes differ under the two explanations.'
  };
  const drills=new WeakMap();
  function activity(l) {
    const concept = parent(l);
    if (concept === l) return null;
    const format = l.title.split(':',1)[0].replace(/ \d+$/,'');
    return {concept, format, prompt:prompts[format], criterion:criteria[format], task:drills.get(l)};
  }
  const topics = new Map();
  const domains = new Map();
  const category = l => l.domain + '|' + l.category;
  const group = (index, key, l) => {
    if (!index.has(key)) index.set(key, []);
    index.get(key).push(l);
  };
  const boilerplate = new Set([
    'The cited source states that this behavior is always the exact opposite.',
    'The cited source defines the opposite behavior.',
    'The concept has no defined behavior and is only an informal label.',
    'It has no defined technical behavior and is only a naming convention.',
    'A stronger statement that is not established by the cited evidence.',
    'The cited source proves the exact opposite in every case.'
  ]);
  const norm = value => value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  for (const l of lessons.values()) {
    if (l !== parent(l)) continue;
    const entry = {title:l.title, claim:source(l), topic:norm(l.title), key:norm(source(l))};
    group(topics, category(l), entry);
    group(domains, l.domain, entry);
  }

  // A matching check asks about attribution. Every alternative is a real statement
  // from a different source concept, never an invented technical falsehood.
  function match(l) {
    const p = parent(l);
    const entries = [{title:p.title, claim:source(p)}];
    const used = new Set([norm(p.title), norm(source(p))]);
    const seed = [...l.id].reduce((n,c) => (31*n + c.charCodeAt(0)) >>> 0, 7);
    for (const pool of [topics.get(category(p)), domains.get(p.domain)]) {
      for (let i=0; i<pool.length && entries.length<4; i++) {
        const entry = pool[(i + seed) % pool.length];
        if (used.has(entry.key) || used.has(entry.topic)) continue;
        used.add(entry.key);
        used.add(entry.topic);
        entries.push(entry);
      }
      if (entries.length===4) break;
    }
    const answer = seed % entries.length;
    entries.splice(answer, 0, entries.shift());
    return {
      kind:'source-match',
      q:'Which statement is paired with “' + p.title + '” in the source lesson?',
      options:entries.map(e => e.claim), answer,
      explanation:source(p),
      optionExplanations:entries.map(e => e.title + ' • ' + e.claim)
    };
  }

  for (const l of lessons.values()) {
    const study = cases[l.id];
    if (study) {
      const {objectives, explanation, why, example, misconception, checks, sources} = study;
      const existing = l.quiz && !boilerplate.has(l.quiz.options[1]) ? [l.quiz] : [];
      const references = [...sources, ...(l.references || [])]
        .filter((r, i, all) => all.findIndex(item => item[1]===r[1])===i);
      Object.assign(l, {objectives, explanation, why, example, misconception, references,
        quiz:checks[0], assessment:[...checks.slice(1), ...existing, ...(l.assessment || [])]});
    } else if (!l.quiz || boilerplate.has(l.quiz.options[1])) {
      l.quiz = match(l);
    }
    const app=application(l);
    if (!app) continue;
    // Keep existing checks, including the original source-matching exercise.
    l.assessment=[l.quiz,...(l.assessment || [])].filter(q=>q && q.q!==app.check.q);
    l.quiz=app.check;
    if (l!==parent(l)) continue;
    const boilerplateExample=/^(Open the Evidence view, verify|Before opening the source, predict|Use the cited evidence to|Use the evidence link to|Use the cited source to)/;
    if (l.example && !boilerplateExample.test(l.example)) app.alternate=l.example;
    if (app.alternate && l.why) app.context=l.why;
    l.explanation=l.explanation.split('\n\n').filter(p=>!/^(This object is|This learning object|The linked authoritative|This object focuses)/i.test(p)).join('\n\n') || source(l);
    if (!l.objectives?.length || /^Explain .* (using |accurately|in accurate )/.test(l.objectives[0])) {
      const topic=l.title.replace(/^(Deep Dive|Evidence Lab|Lab): /,'');
      l.objectives=['Use “'+topic+'” to justify your answer to the worked problem.',
        app.variation?.hint || 'Defend or revise this claim using the evidence from the case. “'+app.focus+'”'];
    }
    l.why=app.focus;
    l.example=app.problem+'\n\n'+app.solution;
    l.misconception=[app.pitfall,l.misconception].filter(Boolean).join(' ');
  }

  // Keep a second, unscored problem outside the graded question bank.
  // Topics without a new variation already have their own subject lab.
  function secondExample(app, getGuide) {
    if (app.variation) return app.variation;
    const record=lessons.get(app.lessonId);
    const g=record && getGuide?.(record);
    if (!g?.essentialQuestion || !(g.reasoningSteps?.length>1)) return null;
    const [hint,...answer]=g.reasoningSteps;
    return {question:g.essentialQuestion,hint,answer:answer.join('\n\n')};
  }

  // Short entry problems for the seven flagship models with linked
  // activities. The larger experiment keeps its own inputs and controls.
  const entryCases={
    'cloud-recovery-rto-rpo':{
      question:'A service takes 45 minutes to restore and loses 20 minutes of changes. RTO is 60 minutes and RPO is 15 minutes. Are both targets met?',
      hint:'Compare restoration time and data age with their own limits.',
      answer:'The service returns 15 minutes inside its time target. The lost work exceeds the data target by five minutes. Recovery misses one objective.'
    },
    'advanced-entanglement':{
      question:'Each of two sources yields only 00 and 11, equally often in the Z basis. Does that observation alone distinguish an ideal Φ+ pair from an equal classical mixture of 00 and 11?',
      hint:'Compare the two predictions in another basis.',
      answer:'No. In the X basis the ideal Φ+ pair has matching outcomes, while that mixture predicts a match only half the time. These two specified models agree in Z.'
    },
    'advanced-qubit-superposition':{
      question:'For θ = 90° and φ = 0°, what are the X+ and Z0 probabilities?',
      hint:'Picture the Bloch vector along positive X.',
      answer:'The state is the X+ eigenstate, so X+ is certain. Its Z amplitudes have equal magnitudes, so Z0 has probability one half.'
    },
    'software-testing-pyramid':{
      question:'A batch requires nonnegative integer counts. One item has count 0 and another has count −2. Could an all-or-nothing import accept the first item only?',
      hint:'Test each field and then apply the batch policy.',
      answer:'Zero passes the field rule and −2 fails. Under all-or-nothing semantics the whole batch must be rejected. Verify that no row became visible.'
    },
    'leadership-sli-slo-sla':{
      question:'At a 99% success target over 5000 eligible requests, how many failed requests remain in budget after 45 failures?',
      hint:'Translate the allowed one percent into requests.',
      answer:'The allowance is 50 failures. Five remain after 45. This conclusion depends on the specified window and eligible population.'
    },
    'math-bayes':{
      question:'A detector flags 90 faulty machines and 60 healthy ones in a test. Among flagged machines, what fraction have faults?',
      hint:'Restrict the denominator to machines producing alarms.',
      answer:'90 of 150 alarms identify a fault. That is 60%. Measuring the fraction of all faulty machines detected would require knowing the misses too.'
    },
    'math-eigen':{
      question:'A matrix sends (2, −1) to (−6, 3). Is the input an eigenvector, and if so what is its eigenvalue?',
      hint:'Look for one scalar that works in both coordinates.',
      answer:'Yes. Multiplication by −3 gives the output in both coordinates. The vector is nonzero and its direction reverses.'
    }
  };
  function critique(q,proposed) {
    const verdict=proposed===q.answer?'Supported. ':'Revise this answer. ';
    return {
      question:q.q+'\n\nConsider this proposed answer. “'+q.options[proposed]+'”\n\nWould you accept it? Explain your decision.',
      answer:verdict+q.optionExplanations[proposed]+(proposed===q.answer?'':
        '\n\n'+q.options[q.answer]+'\n'+q.optionExplanations[q.answer])
    };
  }
  // These flagship checks are also meaningful without the full
  // experiment's default inputs. Other checks stay in the model only.
  const standaloneChecks={
    'cloud-recovery-rto-rpo':[1,2],
    'advanced-entanglement':[1],
    'advanced-qubit-superposition':[0,2],
    'software-testing-pyramid':[0,4],
    'leadership-sli-slo-sla':[0,2],
    'math-bayes':[0,3],
    'math-eigen':[0,1]
  };
  function taskSet(p) {
    const app=application(p),study=cases[p.id];
    const primary=app ? {question:app.problem,answer:app.solution} :
      study ? {question:study.question,answer:study.example} : entryCases[p.id] ||
        {question:p.quiz.q,answer:p.quiz.explanation};
    const tasks=[app?.variation,primary].filter(Boolean);
    const checks=study?.checks || (app?[app.check]:
      (standaloneChecks[p.id]||[]).map(i=>[p.quiz,...p.assessment][i]));
    for (const q of checks) {
      q.options.forEach((_,i)=>tasks.push(critique(q,i)));
    }
    return tasks;
  }

  // Choose a different starting case for each format, then cycle through
  // the cases for repeat visits to that format. Keep these assignments
  // independent of the shuffled quiz choices.
  function assignDrills() {
    const groups=new Map();
    const extensions=['','Compare the result with the original rule in your own words.',
      'Name a missing observation that would force you to reconsider.',
      'Give a second explanation using a different representation.'];
    for (const l of lessons.values()) {
      const a=activity(l);
      if (!a) continue;
      const {concept:p,format,prompt,criterion}=a;
      if (!groups.has(p)) groups.set(p,{tasks:taskSet(p),formats:new Map()});
      const {tasks,formats}=groups.get(p);
      if (!formats.has(format)) formats.set(format,{offset:formats.size,visits:0});
      const slot=formats.get(format), n=slot.visits++;
      const picked=tasks[(slot.offset+n)%tasks.length];
      const focus=application(p)?.focus || cases[p.id]?.why || p.why;
      const hint=picked.hint||focus;
      const extra=extensions[Math.floor(n/tasks.length)%extensions.length];
      const task={...picked,hint,instruction:[prompt,extra].filter(Boolean).join(' ')};
      drills.set(l,task);
      // Replace the inherited activity prose, leaving the original claim,
      // references, source ID, completion and graded checks untouched.
      l.objectives=[task.instruction,criterion];
      l.explanation=[source(p),task.answer].join('\n\n');
      l.example=task.question+'\n\n'+task.answer;
      l.why=focus;
      l.misconception=p.misconception;
    }
  }
  assignDrills();


  // Follow recall with a worked application where the source supplies one.
  // Reuse the source questions by reference and keep activity scores separate.
  for (const l of lessons.values()) {
    const p=parent(l),study=cases[p.id];
    if (p===l || !study) continue;
    const existing=[l.quiz,...(l.assessment || [])];
    const supplemental=study.checks.filter(q=>!existing.some(item=>item?.q===q.q));
    l.assessment=[...(l.assessment||[]),...supplemental];
  }
  const labIds = new Set(window.LearnLabIds || []);
  const relatedLabs = new Map();
  for (const id of labIds) {
    const l = lessons.get(id);
    if (l) group(relatedLabs, parent(l).id, l);
  }
  function labFor(l) {
    const links = relatedLabs.get(parent(l).id) || [];
    return links.find(other => other.id!==l.id && cases[other.id]) ||
      links.find(other => other.id!==l.id);
  }
  // A family shares a single subject pack. Prefer the activity's own
  // investigation, then its source concept, then a related worked lab.
  function caseRecord(l) {
    if (labIds.has(l.id)) return l;
    const p = parent(l);
    return labIds.has(p.id) ? p : labFor(l);
  }
  function investigation(l, getGuide) {
    const record=caseRecord(l), a=activity(l), p=parent(l);
    const app=application(l);
    if (app && (!record || record===p || !labIds.has(l.id))) return {
      question:app.problem, context:'', steps:[app.focus,app.solution,app.pitfall],
      origin:p, type:'application'
    };
    if (!record) return {
      question:a?.prompt || 'Which detail in the example illustrates the central rule? Explain the connection in your own words.',
      context:p.example,
      steps:[p.explanation, p.takeaway],
      origin:p, type:'reflection'
    };
    const study=cases[record.id];
    if (study) return {
      question:study.question,
      context:study.prerequisite,
      steps:[...study.explanation.split('\n\n'), study.example, study.misconception],
      origin:record, type:'worked'
    };
    const g=getGuide(record);
    if (!g) return null;
    return {question:g.essentialQuestion, context:'', steps:g.reasoningSteps, origin:record, type:'lab'};
  }
  function guide(l, base) {
    const study = cases[l.id];
    const video = topicVideo(l);
    const g = video ? {...base, video:{...video, focused:true}} : {...base};
    const app=applications.get(l.id);
    const a=activity(l);
    if (a || app) {
      const p=parent(l), topic=application(p), task=a?.task;
      const trial=task || app.variation;
      const question=trial?.question || g.essentialQuestion;
      const related=topic?.check.q || cases[p.id]?.question || p.quiz.q;
      g.memoryLadder=[
        'What does “'+p.title+'” mean in this example?',
        task?.instruction || topic.focus,
        question, related,
        a?.criterion || topic.pitfall, 'What evidence would change your answer?'
      ];
      if (!labIds.has(l.id) && trial) {
        g.labPlan=[trial.question,trial.hint,trial.instruction || 'Record a prediction and the exact detail on which it depends.',
          'Compare your reasoning with the worked answer in Explain.',
          a?.criterion || app.pitfall];
        if (a) return {...g,essentialQuestion:trial.question,
          starter:{...g.starter,plainStart:source(p),tryThis:task.instruction},
          reasoningSteps:[task.hint,task.answer,p.misconception,a.criterion]};
      }
    }
    if (app && !labIds.has(l.id)) {
      return {...g, essentialQuestion:app.problem,
        starter:{...g.starter, plainStart:source(l), tryThis:app.problem},
        reasoningSteps:[app.focus,app.solution,app.pitfall]};
    }
    if (!study) return g;
    const priorLab = g.labPlan?.length && ![
      'Predict the outcome first.',
      'Predict the outcome before manipulating the model or revealing the answer.'
    ].includes(g.labPlan[0]) ? {question:g.essentialQuestion, steps:g.labPlan} : null;
    return {...g, priorLab, reasoningSteps:study.reasoningSteps || g.reasoningSteps,
      essentialQuestion:study.question, memoryLadder:study.memoryLadder,
      labPlan:study.labPlan, starter:{...g.starter, plainStart:study.explanation.split('\n')[0],
      tryThis:study.labPlan[0]}};
  }

  // Each chart compares quantities that share one unit. The default settings
  // reproduce the lesson example. Changes are local and never update progress.
  const fmt = n => String(Number(n.toFixed(3)));
  const experiments = {
    'physics-kinematics': {
      title:'Track a reversing shuttle',unit:'m',
      ask:'Start at the origin with positive velocity. When does the distance traveled first exceed the magnitude of the displacement?',
      inputs:[['Initial speed (m/s)',4,1,12],['Deceleration before turning (m/s²)',2,1,6],['Elapsed time (s)',4,0,12]],
      calculate(v,a,t){
        const turn=v/a, x=v*t-a*t*t/2, out=t<=turn?x:v*v/(2*a), back=out-x;
        return {bars:[['Forward path',out],['Return path',back],['Distance traveled',out+back]],
          text:'With constant acceleration of −'+a+' m/s², the shuttle turns at '+fmt(turn)+' s. Its position at '+t+' s is '+fmt(x)+' m and its velocity is '+(v-a*t)+' m/s. Subtract the return path for position, add it for distance.'};
      }
    },
    'physics-newton': {
      title:'Load a cart without changing the push',unit:'m/s²',
      ask:'The cart moves right. Keep the 6 N opposing force fixed and vary the push and payload. Can the acceleration reverse while the cart is still moving right?',
      inputs:[['Cart mass (kg)',6,1,15],['Push to the right (N)',18,0,36],['Payload (kg)',6,0,20]],
      calculate(m,p,load){
        const net=p-6;
        return {bars:[['Empty cart, magnitude',Math.abs(net)/m],['Loaded cart, magnitude',Math.abs(net)/(m+load)]],
          text:'Net force = '+p+' − 6 = '+net+' N. '+(net===0?'The velocity stays constant.':'Acceleration points '+(net>0?'right':'left')+'. Loaded acceleration = '+net+' ÷ '+(m+load)+' = '+fmt(net/(m+load))+' m/s² while the cart still moves right.')};
      }
    },
    'physics-torque': {
      title:'Choose a better lever angle',unit:'N·m',
      ask:'A 60 N pull competes with a 40 N pull perpendicular to the same lever. Which can overcome the opposing torque?',
      inputs:[['Radius (m)',0.4,0.1,1,0.1],['Angle of 60 N pull (°)',30,0,180,5],['Opposing torque (N·m)',14,0,40]],
      calculate(r,angle,load){
        const arm=r*Math.sin(angle*Math.PI/180), torque=angle===180?0:60*arm, other=40*r;
        const outcome=n=>Math.abs(n-load)<1e-9?'balances the load':n>load?'wins':'falls short';
        return {bars:[['Opposing torque',load],['Perpendicular pull',other],['Angled pull',torque]],
          text:'Moment arm = '+fmt(arm)+' m. The 60 N pull '+outcome(torque)+' and the 40 N pull '+outcome(other)+'. At a fixed radius, the perpendicular component controls the turning effect.'};
      }
    },
    'physics-kirchhoff': {
      title:'Balance current at a junction',unit:'A',
      ask:'A shared resistor feeds two parallel branches. What happens to branch B when you increase the resistance in branch A?',
      inputs:[['Ideal source (V)',12,0,24],['Shared resistor (Ω)',2,1,12],['Branch A (Ω)',6,1,12],['Branch B (Ω)',3,1,12]],
      calculate(v,r,a,b){
        const node=v/(1+r*(1/a+1/b)), ia=node/a, ib=node/b;
        return {bars:[['Branch A',ia],['Branch B',ib],['Through shared resistor',ia+ib]],
          text:'The branches share '+fmt(node)+' V. Adding their currents gives '+fmt(ia+ib)+' A, equal to the drop of '+fmt(v-node)+' V across the shared resistor divided by '+r+' Ω.'};
      }
    },
    'physics-v06-lab-explore-wave-interference': {
      title:'Cancel two waves at a point',unit:'mm',
      ask:'Two sinusoidal waves have the same frequency. Find the amplitude and phase conditions that keep the sum at zero through the entire cycle.',
      inputs:[['First amplitude (mm)',3,0,10],['Second amplitude (mm)',2,0,10],['Phase offset (°)',180,0,360,15]],
      calculate(a,b,phase){
        const p=phase*Math.PI/180, peak=Math.sqrt(Math.max(0,a*a+b*b+2*a*b*Math.cos(p)));
        return {bars:[['First amplitude',a],['Second amplitude',b],['Combined amplitude',peak]],
          text:'At quarter-cycle intervals the sum reads '+[0,1,2,3].map(i=>fmt(a*Math.sin(i*Math.PI/2)+b*Math.sin(i*Math.PI/2+p))).join(', ')+' mm. '+(peak===0?'The sum vanishes at every instant.':'A single zero reading does not establish cancellation throughout the cycle.')};
      }
    },
    'physics-gravity': {
      title:'Move farther from the planet',unit:'N',
      ask:'A spherical planet has radius 6,000 km and surface gravity 10 m/s². How far above the surface must you go to reduce the weight to one quarter?',
      inputs:[['Mass (kg)',4,1,36],['Altitude (km)',6000,0,24000,500]],
      calculate(m,h){
        const d=6000+h, ratio=(6000/d)**2;
        return {bars:[['At the surface',m*10],['At altitude',m*10*ratio]],
          text:'Distance from the center is '+d+' km. Squaring the ratio 6,000 ÷ '+d+' gives '+fmt(ratio*100)+'% of the surface force. Local gravitational acceleration is '+fmt(10*ratio)+' m/s².'};
      }
    },
    'physics-angular-momentum': {
      title:'Pull mass toward a spin axis',unit:'J',
      ask:'Without external torque the angular momentum is constant. Does reducing rotational inertia also conserve rotational kinetic energy?',
      inputs:[['Initial inertia (kg·m²)',4,1,10],['Initial angular speed (rad/s)',3,0,10],['Final inertia (kg·m²)',2,1,10]],
      calculate(a,w,b){
        const momentum=a*w, before=a*w*w/2, after=momentum**2/(2*b);
        return {bars:[['Initial kinetic energy',before],['Final kinetic energy',after]],
          text:'Angular momentum stays at '+momentum+' kg·m²/s, so the new angular speed is '+fmt(momentum/b)+' rad/s. The change in rotational energy is '+fmt(after-before)+' J. A positive change requires another energy source.'};
      }
    },
    'physics-v08-deep-dive-gravitational-potential-energy-near-earth': {
      title:'Move the zero of potential energy',unit:'J',
      ask:'A load starts 1 m above the floor. Set the reference shelf above both positions. Does that change how much potential energy the load gains?',
      inputs:[['Load (kg)',4,1,15],['Final height (m)',3.5,1,8,0.5],['Reference shelf (m)',2,0,10,0.5]],
      calculate(m,h,ref){
        const start=m*9.8*(1-ref), end=m*9.8*(h-ref);
        return {bars:[['Initial energy, magnitude',Math.abs(start)],['Final energy, magnitude',Math.abs(end)],['Energy gained',m*9.8*(h-1)]],
          text:'Relative to the shelf the signed energies are '+fmt(start)+' J and '+fmt(end)+' J. Subtract the initial signed value from the final one. The shelf height cancels for constant g = 9.8 m/s².'};
      }
    },
    'physics-v08-evidence-lab-gravitational-potential-energy-near-earth': {
      title:'Divide launch energy by direction',unit:'J',
      ask:'Ignore drag and use constant gravity. Which part of a ball’s launch energy becomes gravitational potential energy by the highest point?',
      inputs:[['Ball mass (kg)',1,1,10],['Launch speed (m/s)',20,0,40],['Elevation (°)',30,0,90,5]],
      calculate(m,v,angle){
        const total=m*v*v/2, gain=total*Math.sin(angle*Math.PI/180)**2;
        return {bars:[['At launch',total],['Kinetic at the peak',total-gain],['Potential gained',gain]],
          text:'Vertical speed at launch = '+fmt(v*Math.sin(angle*Math.PI/180))+' m/s. The rise is '+fmt(gain/(m*9.81))+' m with g = 9.81 m/s². The horizontal velocity remains constant.'};
      }
    },
    'physics-v08-deep-dive-doppler-effect': {
      title:'Hear the shift as a source passes',unit:'Hz',
      ask:'Compare a source moving directly toward and directly away from a stationary listener in still air. Are the two shifts equal in magnitude?',
      inputs:[['Emitted frequency (Hz)',440,100,1000,10],['Sound speed (m/s)',343,300,360],['Source speed (m/s)',30,0,120]],
      calculate(f,c,u){
        const high=f*c/(c-u), low=f*c/(c+u);
        return {bars:[['Emitted',f],['Approaching',high],['Receding',low]],
          text:'On approach the shift is '+fmt(high-f)+' Hz. On departure it is '+fmt(low-f)+' Hz. Replacing c − u by c + u changes the denominator, so equal speeds need not give symmetric shifts.'};
      }
    },
    'physics-v08-evidence-lab-wave-speed-frequency-wavelength': {
      title:'Measure a traveling wave',unit:'m/s',
      ask:'The crest spacing is measured in space and the period in time. Which pair of measurements reproduces the same speed as the first test?',
      inputs:[['Time between crests (ms)',4,1,12,0.5],['Distance between crests (cm)',136,10,400]],
      calculate(period,length){
        const f=1000/period, speed=f*length/100;
        return {bars:[['Reference test',340],['Measured speed',speed]],
          text:'A period of '+period+' ms gives '+fmt(f)+' Hz. Multiply by '+fmt(length/100)+' m per cycle to obtain '+fmt(speed)+' m/s. '+(Math.abs(speed-340)<1e-9?'These measurements agree with the reference.':'Compare the spacing-to-period ratio with the reference.')};
      }
    },
    'math-derivatives': {
      title:'Compare a tangent with a secant',unit:'m/s',
      ask:'Position is 2t² + t meters. Shrink the forward time interval h. Which part of the measured average velocity disappears?',
      inputs:[['Start time (s)',3,0,10],['Forward interval (s)',1,0.1,3,0.1]],
      calculate(t,h){
        const tangent=4*t+1;
        return {bars:[['Forward average',tangent+2*h],['Instantaneous',tangent]],
          text:'The forward quotient expands to 4t + 1 + 2h. It exceeds the tangent slope by '+fmt(2*h)+' m/s. Taking the limit removes that term without dividing by zero.'};
      }
    },
    'math-integral': {
      title:'Separate tank volume from meter traffic',unit:'L',
      ask:'Flow is 4 − 2t liters per minute. What does a two-way flow meter count after the flow reverses at minute two?',
      inputs:[['Starting volume (L)',10,5,30],['Elapsed time (min)',3,0,5,0.5]],
      calculate(v,t){
        const inflow=t<2?4*t-t*t:4, outflow=Math.max(0,t-2)**2;
        return {bars:[['Entered',inflow],['Left',outflow],['Total through meter',inflow+outflow],['In tank',v+inflow-outflow]],
          text:'Net volume change = '+fmt(inflow)+' − '+fmt(outflow)+' = '+fmt(inflow-outflow)+' L. Add this signed change to '+v+' L. The meter counts both directions positively.'};
      }
    },
    'math-v06-radians': {
      title:'Unroll a wheel’s arc',unit:'m',
      ask:'Compare the arc traced by a mark on the rim with one full circumference. Can two different wheels trace the same arc at different angles?',
      inputs:[['Wheel radius (cm)',15,5,100],['Turn (°)',120,0,360,15]],
      calculate(r,angle){
        const theta=angle*Math.PI/180;
        return {bars:[['Circumference',2*Math.PI*r/100],['Arc length',r*theta/100]],
          text:'The turn covers '+fmt(angle/360)+' revolutions or '+fmt(theta)+' radians. Multiply the angle in radians by '+fmt(r/100)+' m. The 180° mark gives half the circumference.'};
      }
    },
    'math-v06-unit-circle-coordinates': {
      title:'Place the tip of a rotating arm',unit:'m',
      ask:'The pivot is at (1, 3) m. Measure the angle counterclockwise from the positive horizontal. Which two angles put the tip at the same height on opposite sides?',
      inputs:[['Arm length (m)',2,0.5,3,0.5],['Angle (°)',150,0,360,15]],
      calculate(r,a){
        const x=r*Math.cos(a*Math.PI/180), y=r*Math.sin(a*Math.PI/180);
        return {bars:[['Horizontal reach, magnitude',Math.abs(x)],['Vertical reach, magnitude',Math.abs(y)],['Tip height',3+y]],
          text:'The signed offset is ('+fmt(x)+', '+fmt(y)+') m. Add the pivot coordinates to get ('+fmt(1+x)+', '+fmt(3+y)+') m. Changing the angle keeps the offset length at '+r+' m.'};
      }
    },
    'math-v06-exponential-functions': {
      title:'Watch a fixed fraction decay',unit:'units',
      ask:'Each stage retains a constant percentage of its input. Does each stage remove the same number of units?',
      inputs:[['Initial amount',100,10,200,10],['Retained per stage (%)',80,25,100,5],['Number of stages',5,1,6]],
      calculate(initial,retained,n){
        const ratio=retained/100, before=initial*ratio**(n-1), end=before*ratio;
        return {bars:[['Start',initial],['Before last stage',before],['After last stage',end]],
          text:'Multiply by '+fmt(ratio)+' at each stage. The first stage removes '+fmt(initial*(1-ratio))+' units and the last removes '+fmt(before-end)+' units. The amount entering the stage controls the loss.'};
      }
    },
    'math-v06-lab-explore-dot-product-geometry': {
      title:'Check the angle between two offsets',unit:'m²',
      ask:'Two arrows start at the origin. Compare the angle between them against a 10° limit. What happens to that test if an arrow has zero length?',
      inputs:[['First east (m)',3,-6,6],['First north (m)',4,-6,6],['Second east (m)',4,-6,6],['Second north (m)',3,-6,6]],
      calculate(a,b,c,d){
        const u=a*a+b*b,v=c*c+d*d,dot=a*c+b*d, dist=u+v-2*dot;
        const angle=u*v ? Math.acos(Math.min(1,Math.max(-1,dot/Math.sqrt(u*v))))*180/Math.PI : null;
        return {bars:[['First squared length',u],['Second squared length',v],['Squared endpoint distance',dist]],
          text:'Dot product = '+dot+' m². '+(angle===null?'A zero vector has no direction, so there is no angle to compare.':'Dividing by the product of lengths gives a cosine of '+fmt(dot/Math.sqrt(u*v))+'. The angle of '+fmt(angle)+'° '+(angle<=10?'meets':'exceeds')+' the 10° limit.')};
      }
    },
    'math-v08-deep-dive-random-variable': {
      title:'Count failed parts in a pair',unit:'%',
      ask:'Let X count failed parts in two independent inspections. Which outcomes contribute to exactly one failure?',
      inputs:[['First failure probability (%)',10,0,100],['Second failure probability (%)',20,0,100]],
      calculate(a,b){
        const none=(100-a)*(100-b)/100, first=a*(100-b)/100, second=b*(100-a)/100;
        return {bars:[['X = 0',none],['X = 2',a*b/100],['X = 1',first+second]],
          text:'Only the first fails in '+fmt(first)+'% of pairs. Only the second fails in '+fmt(second)+'%. These outcomes are disjoint. At least one fails in '+fmt(100-none)+'% of pairs.'};
      }
    },
    'math-v08-deep-dive-exponential-function': {
      title:'Find the background in a decay reading',unit:'units',
      ask:'A sensor reads a decaying signal plus a constant background. Which value halves every six minutes?',
      inputs:[['Initial signal',80,10,200,10],['Background',10,0,40],['Time (min)',3,0,24]],
      calculate(signal,base,t){
        const excess=signal*2**(-t/6);
        return {bars:[['Background',base],['Remaining signal',excess],['Sensor reading',base+excess]],
          text:'At '+fmt(t/6)+' half-lives the signal contributes '+fmt(excess)+' units. In six more minutes the reading will be '+fmt(base+excess/2)+' units because the background stays at '+base+'.'};
      }
    },
    'math-v06-determinants': {
      title:'Collapse a unit square',unit:'square units',
      ask:'Use the two columns of a matrix as edges of a parallelogram. Can you flip its orientation without changing its area?',
      inputs:[['Column 1, x',2,-5,5],['Column 2, x',4,-5,5],['Column 1, y',1,-5,5],['Column 2, y',2,-5,5]],
      calculate(a,b,c,d){
        const det=a*d-b*c;
        return {bars:[['Unit square',1],['Transformed area',Math.abs(det)]],
          text:'Determinant = ('+a+' × '+d+') − ('+b+' × '+c+') = '+det+'. '+(det===0?'The image has zero area. Different input points can coincide.':det<0?'The map reverses orientation. The area is the absolute value.':'The map preserves orientation. Its determinant is the area scale.')};
      }
    },
    'math-v08-deep-dive-quadratic-function': {
      title:'Catch a peak between frames',unit:'m',
      ask:'An idealized height is h(t) = 2 + vt − 5t². Start sampling at time zero. Can a coarser grid ever catch a peak that a finer one misses?',
      inputs:[['Initial vertical speed (m/s)',15,5,30],['Time between samples (s)',1,0.1,2,0.1]],
      calculate(v,dt){
        const peakTime=v/10, peak=2+v*v/20, sample=Math.round(peakTime/dt)*dt;
        const gap=5*(peakTime-sample)**2;
        return {bars:[['True peak',peak],['Highest sampled height',peak-gap],['Height missed',gap]],
          text:'The peak occurs at '+fmt(peakTime)+' s. A nearest sample is at '+fmt(sample)+' s. The height error is five times the squared time offset. Try a sample right at the peak.'};
      }
    },
    'math-v08-deep-dive-system-of-linear-equations': {
      title:'Recover a production mix from a meter',unit:'parts',
      ask:'Machine A uses 2 Wh per part and B uses 5 Wh. Which readings can be explained by whole parts with the stated production total?',
      inputs:[['Total parts',70,10,100],['Energy reading (Wh)',224,20,500]],
      calculate(n,wh){
        const extra=wh-2*n, b=extra/3;
        const valid=b>=0&&b<=n&&Number.isInteger(b);
        return {bars:valid?[['Parts from A',n-b],['Parts from B',b]]:[['Total reported',n]],
          text:'Using A alone would take '+2*n+' Wh. Each B part adds 3 Wh. '+(valid?'The counts check out because '+(n-b)+' × 2 + '+b+' × 5 = '+wh+' Wh.':b<0||b>n?'This reading is outside the possible range of '+2*n+' to '+5*n+' Wh.':'Solving gives '+fmt(b)+' B parts. A fractional count cannot explain this exact reading.')};
      }
    },
    'math-v08-deep-dive-definite-integral': {
      title:'Squeeze a transfer total between sums',unit:'MB',
      ask:'The transfer rate is t² MB/s from time zero. Compare left and right sums on equal time intervals. Does doubling the interval count halve the gap?',
      inputs:[['Duration (s)',3,1,10],['Number of intervals',3,1,30]],
      calculate(t,n){
        const dt=t/n, gap=dt*t*t;
        let left=0;
        for(let i=0;i<n;i++)left+=dt*(i*dt)**2;
        return {bars:[['Left sum',left],['Exact total',t**3/3],['Right sum',left+gap],['Gap',gap]],
          text:'The rate increases, so the left sum is low and the right sum is high. Interior samples cancel in their difference, leaving '+fmt(dt)+' s times the endpoint rate change of '+t*t+' MB/s.'};
      }
    },
    'advanced-pipeline': {
      title:'Fill an instruction pipeline',unit:'ns',
      ask:'Each balanced stage takes one cycle. How does a longer stream change average time per instruction when the stall count stays fixed?',
      inputs:[['Stages',5,1,12],['Instructions',8,1,40],['Cycle time (ns)',2,1,10],['Extra stall cycles',2,0,10]],
      calculate(k,n,period,stalls){
        const ideal=k+n-1, elapsed=(ideal+stalls)*period;
        return {bars:[['First result without stalls',k*period],['Whole stream without stalls',ideal*period],['Whole stream with stalls',elapsed]],
          text:'The first instruction needs '+k+' stages. Each of the other '+(n-1)+' instructions adds a cycle before stalls. Average elapsed time is '+fmt(elapsed/n)+' ns per instruction.'};
      }
    },
    'advanced-simd': {
      title:'Fit a tail into vector lanes',unit:'lane slots',
      ask:'Each group reserves a full vector. Which input lengths leave no masked lanes in the final group?',
      inputs:[['Readings',19,1,100],['Lanes per group',8,2,16,2]],
      calculate(n,w){
        const groups=Math.ceil(n/w), slots=groups*w;
        return {bars:[['Reserved',slots],['Useful',n],['Masked',slots-n]],
          text:'Groups needed = '+groups+'. Useful fraction = '+fmt(100*n/slots)+'%. A small remainder uses a whole group. These counts alone cannot predict elapsed time.'};
      }
    },
    'advanced-v06-cuda-grids-and-blocks': {
      title:'Cover the last pixel in a grid',unit:'threads',
      ask:'Assign one thread per pixel in equal blocks. Compare a length that exactly fills a block with a length one pixel larger.',
      inputs:[['Pixels',1003,1,4096],['Threads per block',128,32,256,32]],
      calculate(n,b){
        const blocks=Math.ceil(n/b), launched=blocks*b;
        return {bars:[['Launched',launched],['Processing pixels',n],['Outside image',launched-n]],
          text:'Block '+(blocks-1)+' starts at pixel '+(blocks-1)*b+'. Its local thread '+((n-1)%b)+' processes pixel '+(n-1)+'. A bounds check skips every global index at or above '+n+'.'};
      }
    },
    'advanced-v06-cuda-managed-memory-migration': {
      title:'Move a working image between processors',unit:'KiB',
      ask:'Start and end on the CPU. Assume each handoff migrates every page. How much traffic does a CPU read after every GPU pass add?',
      inputs:[['Pages',8,1,32],['Page size (KiB)',64,4,128,4],['GPU passes',2,1,8]],
      calculate(pages,size,passes){
        const image=pages*size;
        return {bars:[['One handoff',image],['CPU reads only at end',2*image],['CPU reads after each pass',2*image*passes]],
          text:'Keeping the image on the GPU between passes saves '+(passes-1)+' round trips, or '+2*image*(passes-1)+' KiB. Real migration can depend on page placement and access patterns.'};
      }
    },
    'advanced-v06-cuda-warp-execution': {
      title:'Group pixels by branch',unit:'instructions',
      ask:'Two warps of 32 lanes handle 32 bright and 32 dark pixels. Compare grouping by treatment with mixing both treatments in each warp.',
      inputs:[['Bright path instructions',4,1,16],['Dark path instructions',4,1,16]],
      calculate(a,b){
        const grouped=a+b;
        return {bars:[['Grouped paths',grouped],['Mixed paths',2*grouped]],
          text:'Both layouts perform '+32*grouped+' useful lane operations. The mixed layout issues both paths twice with half the lanes active on average. This model excludes scheduling and any cost of rearranging pixels.'};
      }
    },
    'advanced-v07-context-switch': {
      title:'Account for two task switches',unit:'µs',
      ask:'Task A yields to B and then resumes. Which interval changes if you reduce the cost of a switch?',
      inputs:[['First A interval (µs)',40,1,100],['B interval (µs)',20,1,100],['Cost per switch (µs)',3,0,20]],
      calculate(a,b,s){
        const end=a+b+2*s;
        return {bars:[['Useful execution',a+b],['Switching',2*s],['Until A resumes',end]],
          text:'A → B and B → A cost '+2*s+' µs together, or '+fmt(200*s/end)+'% of the elapsed time. The model assumes exact state restoration and no other delays.'};
      }
    },
    'lab-parallel-thinking': {
      title:'Schedule three map layers',unit:'s',
      ask:'Reading and assembly take two seconds each. With two workers, one draws terrain while the other draws roads then labels. Can a third worker improve this schedule?',
      inputs:[['Terrain (s)',7,1,20],['Roads (s)',4,1,20],['Labels (s)',3,1,20]],
      calculate(t,r,l){
        const two=4+Math.max(t,r+l), three=4+Math.max(t,r,l);
        return {bars:[['One worker',4+t+r+l],['Two workers',two],['Three workers',three]],
          text:'With two workers the longer branch takes '+Math.max(t,r+l)+' s. The third worker separates roads from labels, saving '+(two-three)+' s. The shared read and assembly still take four seconds.'};
      }
    },
    'advanced-v05-checkpoint-restart': {
      title:'Choose a checkpoint interval',unit:'min',
      ask:'A 100-step run takes one minute per step. One interruption occurs after the indicated step and any checkpoint due then. Restart takes one minute. No checkpoint is needed at the finish.',
      inputs:[['Last completed step',73,1,99],['Steps between saves',20,1,100],['Cost per save (min)',2,0,10]],
      calculate(step,gap,cost){
        const saved=Math.floor(step/gap)*gap, redo=step-saved, writes=Math.floor(99/gap);
        return {bars:[['Repeated work',redo],['Saving time',writes*cost],['Total with restart',101+redo+writes*cost]],
          text:'Resume from step '+saved+'. Repeating '+redo+' steps costs '+redo+' min. There are '+writes+' writes during the run. A shorter interval can reduce rework while adding more writes.'};
      }
    },
    'software-sql-joins': {
      title:'Count rows after a left join',unit:'rows',
      ask:'Ada, Bo and Cam each have one row in a people table. Each registration matches one person. Can a join produce more rows than either input?',
      inputs:[['Ada registrations',2,0,8],['Bo registrations',1,0,8],['Cam registrations',0,0,8]],
      calculate(a,b,c){
        const matches=a+b+c, empty=[a,b,c].filter(v=>v===0).length;
        return {bars:[['People',3],['Inner join',matches],['Left join',matches+empty]],
          text:'The left join preserves '+empty+' people without matches. COUNT(*) gives '+(matches+empty)+' while COUNT(registration_id) counts '+matches+' non-null IDs.'};
      }
    },
    'software-queue': {
      title:'Follow three jobs through two workers',unit:'s',
      ask:'A, B and C arrive in that order at time zero. Two workers immediately take A and B. Which job finishes last?',
      inputs:[['A duration (s)',8,1,30],['B duration (s)',2,1,30],['C duration (s)',1,1,30]],
      calculate(a,b,c){
        const start=Math.min(a,b), end=start+c, last=Math.max(a,b,end);
        return {bars:[['A finishes',a],['B finishes',b],['C finishes',end]],
          text:'The first free worker starts C at '+start+' s. The waiting queue is then empty. The last completion time is '+last+' s for '+['A','B','C'].filter((_,i)=>[a,b,end][i]===last).join(' and ')+'.'};
      }
    },
    'software-v06-lab-read-a-postgresql-query-plan': {
      title:'Read a repeated plan node',unit:'rows',
      ask:'The inner scan runs once per outer row in this nested loop. How can a small per-loop estimation error become a large difference in row counts?',
      inputs:[['Loop count',200,1,1000],['Estimated rows per loop',1,0,20],['Actual rows per loop',3,0,20]],
      calculate(loops,estimate,actual){
        const difference=(actual-estimate)*loops;
        return {bars:[['Estimated across loops',estimate*loops],['Observed across loops',actual*loops]],
          text:'Observed minus estimated = '+difference+' rows over '+loops+' loops. Treat the displayed averages as exact here. A real plan can round them, and later conditions may remove rows.'};
      }
    },
    'software-observability-code': {
      title:'Compare metric label combinations',unit:'series',
      ask:'Each call has one route, one outcome and a unique ID. How many metric series could appear in this sample if you add the ID as a label?',
      inputs:[['Route templates',4,1,25],['Outcome classes',3,1,8],['Calls',10000,10,20000,10]],
      calculate(routes,codes,calls){
        const aggregate=Math.min(routes*codes,calls);
        return {bars:[['Without ID, maximum',aggregate],['With unique IDs',calls]],
          text:'There are '+routes*codes+' possible route and outcome pairs. The sample can show at most '+aggregate+'. Recording request IDs in event logs keeps individual lookups available without multiplying metric series.'};
      }
    },
    'software-message-queues': {
      title:'Handle repeated thumbnail deliveries',unit:'writes',
      ask:'Each image version has one requested size. After the first successful write, a lost reply triggers repeat deliveries. What does checking the completed output save?',
      inputs:[['Image versions',1,1,20],['Deliveries per version',2,1,10]],
      calculate(versions,deliveries){
        const blind=versions*deliveries;
        return {bars:[['Always rewrite',blind],['Check existing output',versions],['Writes avoided',blind-versions]],
          text:'A key includes the version and size. A sequential worker verifies the completed output before acknowledging a repeat. This example assumes reliable storage and excludes simultaneous writes.'};
      }
    },
    'software-arrays-linked': {
      title:'Make room in an array',unit:'elements',
      ask:'An array has a spare slot. Insert at the chosen zero-based index. How does insertion near the front differ from appending?',
      inputs:[['Elements before insertion',5,1,30],['Insert at index',2,0,30]],
      calculate(n,index){
        if(index>n)return {bars:[['Array length',n]],text:'Index '+index+' leaves a gap. Choose an index from 0 through '+n+' for this insertion.'};
        return {bars:[['Stay in place',index],['Shift right',n-index]],
          text:'Move '+(n-index)+' elements, starting from the end to avoid overwriting unread data. A linked list can instead reconnect links once the insertion point is known. Locating that point may require traversal.'};
      }
    },
    'software-tree': {
      title:'Search two trees with the same keys',unit:'comparisons',
      ask:'Keys are the integers 1 through n. Compare a tree built by recursively choosing the middle key with one built by ascending insertion. One comparison is charged per visited node.',
      inputs:[['Keys',7,1,31],['Search key',7,1,32]],
      calculate(n,target){
        let low=1, high=n, steps=0;
        const path=[];
        while(low<=high){
          const mid=Math.floor((low+high)/2);
          steps++;path.push(mid);
          if(mid===target)break;
          if(mid<target)low=mid+1;
          else high=mid-1;
        }
        return {bars:[['Ascending insertion',Math.min(n,target)],['Middle first',steps]],
          text:'Middle-first path (lower middle on ties) → '+path.join(' → ')+'. '+(target>n?'Both searches end without a match.':'The key is present in both trees.')+' Even a long chain finds its first key immediately.'};
      }
    },
    'cloud-dns-resolution': {
      title:'Watch two DNS answers diverge',unit:'s',
      ask:'A resolver cached the original record at time zero. It honors the full TTL without prefetching or serving stale data. When could a fresh lookup see a different address?',
      inputs:[['Original TTL (s)',300,0,600,10],['Record changes at (s)',120,0,600,10],['Query at (s)',180,0,600,10]],
      calculate(ttl,change,now){
        const left=Math.max(0,ttl-now);
        return {bars:[['Initial TTL',ttl],['Age at query',now],['Remaining on original entry',left]],
          text:now<change?'The change is still in the future. Both resolvers can return the original address.':left?'The authority now has the new address. This resolver can use its original answer for '+left+' more seconds.':'The original entry has expired. A new query to the updated authority can obtain the changed address.'};
      }
    },
    'cloud-observability-signals': {
      title:'Account for parallel spans',unit:'ms',
      ask:'Two calls each last 160 ms. Inventory begins at 20 ms and pricing begins at the selected time. How much of the parent request falls outside both calls?',
      inputs:[['Parent duration (ms)',300,300,800,10],['Pricing starts (ms)',100,0,140,10]],
      calculate(duration,start){
        const overlap=160-Math.abs(start-20), covered=320-overlap;
        return {bars:[['Parent',duration],['Overlap',overlap],['Covered by either',covered],['Outside both',duration-covered]],
          text:'The intervals are 20–180 ms and '+start+'–'+(start+160)+' ms. Subtract the '+overlap+' ms overlap once. Time outside both spans could include waiting or work missing from the trace.'};
      }
    },
    'cloud-backup-321': {
      title:'Compare offsite and local recovery points',unit:'hours',
      ask:'Two local copies share one studio. The third is offsite. If the studio is unavailable, how old is the surviving copy?',
      inputs:[['Local backup age (hours)',12,0,24],['Full days since offsite copy',3,0,14],['Additional hours',0,0,23]],
      calculate(local,days,hours){
        const age=24*days+hours;
        return {bars:[['Local backup age',local],['Offsite backup age',age]],
          text:'The offsite copy is '+age+' hours old. Changes made since then may need reconstruction. A count of copies does not establish how recent or usable the surviving data will be.'};
      }
    },
    'cloud-v05-opentelemetry-signals': {
      title:'Test what an average hides',unit:'loads',
      ask:'Compare six loads of 40, 60, 80, 100, 160 and 220 ms with six identical loads. When their means agree, must the same number meet the target?',
      inputs:[['Target at or below (ms)',100,40,220,10],['Each comparison load (ms)',110,40,220,10]],
      calculate(target,constant){
        const met=[40,60,80,100,160,220].filter(t=>t<=target).length;
        return {bars:[['Meeting target, identical',constant<=target?6:0],['Meeting target, varied',met]],
          text:'The varied loads average 110 ms and '+met+' of six meet the target. The comparison average is '+constant+' ms. Keeping the threshold inclusive matters when a time equals it.'};
      }
    },
    'cloud-v07-lab-calculate-hpa-replica-targets': {
      title:'Apply a replica ceiling',unit:'replicas',
      ask:'Assume equal requests, constant work and a minimum of one replica. Can a maximum prevent the utilization target from being reached?',
      inputs:[['Current replicas',4,1,20],['Current utilization (%)',75,1,150],['Target utilization (%)',50,10,100],['Maximum replicas',5,1,30]],
      calculate(n,now,target,max){
        const raw=Math.ceil(n*now/target), next=Math.min(raw,max);
        return {bars:[['Current',n],['Ratio rounded up',raw],['After ceiling',next]],
          text:'The new utilization estimate is '+fmt(n*now/next)+'% per replica. '+(raw>max?'The configured ceiling limits this calculation.':'The ratio fits within the ceiling.')+' This simplified step omits readiness, tolerance and stabilization rules.'};
      }
    },
    'leadership-error-budget': {
      title:'Track the remaining error budget',unit:'requests',
      ask:'The goal is 99.9% success. Keep the number of failures fixed and change the total volume. When is the allowance exhausted?',
      inputs:[['Thousands of eligible requests',200,1,500],['Failed requests',150,0,600]],
      calculate(volume,bad){
        const excess=bad-volume;
        return {bars:[['Allowed failures',volume],['Failed',bad],['Remaining allowance',Math.max(0,-excess)]],
          text:'At one failure per thousand eligible requests, the allowance is '+volume+'. The sample uses '+fmt(100*bad/volume)+'% of the budget. '+(excess>0?'It exceeds the allowance by '+excess+'.':excess===0?'There is no margin left.':'The target is currently met.')};
      }
    },
    'leadership-v08-deep-dive-toil': {
      title:'Estimate the cost of automation',unit:'min/week',
      ask:'Each manual check takes six minutes. Include both ongoing maintenance and time spent reviewing exceptions. When will a nine-hour build pay back?',
      inputs:[['Weekly checks',30,0,100],['Weekly maintenance (min)',30,0,180,5],['Weekly exception review (min)',15,0,120,5]],
      calculate(checks,maintenance,review){
        const manual=6*checks, automated=maintenance+review, saved=manual-automated;
        return {bars:[['Manual time',manual],['Ongoing automation time',automated],['Time saved',Math.max(0,saved)]],
          text:saved>0?'At constant volume it takes 540 ÷ '+saved+' ≈ '+fmt(540/saved)+' weeks to recover the build time.':'There is no time payback at this volume. The automated process takes '+(-saved)+' additional minutes each week.'};
      }
    },
    'leadership-v08-deep-dive-business-impact-analysis': {
      title:'Work backward from dispatch',unit:'min',
      ask:'Orders must leave at 16:00. First restore identity, then the application, then validate orders. How early must work begin if no tasks overlap?',
      inputs:[['Identity (min)',15,0,60],['Application (min)',25,0,90],['Validation (min)',20,0,60]],
      calculate(idTime,app,verify){
        const total=idTime+app+verify;
        const clock=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
        return {bars:[['Validation',verify],['Application and validation',app+verify],['All work',total]],
          text:'Begin identity by '+clock(960-total)+', application recovery by '+clock(960-app-verify)+' and validation by '+clock(960-verify)+'. These latest starts leave no margin for delays.'};
      }
    },
    'leadership-v08-deep-dive-contingency-plan-testing': {
      title:'Time a full rehearsal',unit:'min',
      ask:'An exercise includes notification, service restoration and verification of a booking. Is the thirty-minute target met if the stages run in sequence?',
      inputs:[['Notify (min)',6,0,30],['Restore (min)',21,1,60],['Verify booking (min)',7,1,30]],
      calculate(call,restore,verify){
        const total=call+restore+verify, gap=total-30;
        return {bars:[['Target',30],['Elapsed',total],['Minutes late',Math.max(0,gap)]],
          text:'The system is back at minute '+(call+restore)+' and the booking is confirmed at minute '+total+'. '+(gap>0?'The exercise misses the target by '+gap+' min.':gap===0?'The exercise meets the target with no margin.':'The exercise has '+(-gap)+' min to spare.')};
      }
    },
    'cyber-v08-evidence-lab-csf-protect-function': {
      title:'Reconcile review records with active accounts',unit:'accounts',
      ask:'There are 20 active approvers. Remove duplicate records and entries for retired accounts before reporting coverage. The two excluded groups are disjoint.',
      inputs:[['Distinct active accounts reviewed',17,0,20],['Extra review records',2,0,10],['Records for retired accounts',1,0,10]],
      calculate(distinct,duplicates,retired){
        if(distinct===0&&duplicates>0)return {bars:[['Active roster',20],['Unreviewed',20]],text:'With zero reviewed active accounts there can be no duplicate reviews of active accounts. Set the extra review count to zero.'};
        return {bars:[['Active roster',20],['Reviewed active accounts',distinct],['Still to review',20-distinct]],
          text:'Raw record count = '+(distinct+duplicates+retired)+'. Subtract '+duplicates+' for duplicates and '+retired+' for retired accounts. Coverage is '+distinct+' ÷ 20 = '+5*distinct+'%.'};
      }
    },
    'leadership-v06-queue-growth-under-overload': {
      title:'When will the queue empty?', unit:'jobs/s',
      ask:'Start with an empty queue. What happens if the arrival rate after the burst reaches capacity?',
      inputs:[['Burst arrivals (jobs/s)',140,0,250],['Burst length (s)',30,1,120],['Service capacity (jobs/s)',100,1,250],['Later arrivals (jobs/s)',80,0,250]],
      calculate(burst,t,service,late){
        const waiting=Math.max(0,burst-service)*t, spare=service-late;
        const message=spare<0?'The queue then grows by '+(-spare)+' jobs/s.':
          waiting===0?'No jobs need to drain.':spare===0?'The queue stays at this size.':
          'Drain time is '+waiting+' ÷ '+spare+' ≈ '+fmt(waiting/spare)+' s.';
        return {bars:[['Burst',burst],['Capacity',service],['Later',late]],
          text:'After '+t+' s, '+waiting+' jobs are waiting. '+message+' Rates are constant within each interval.'};
      }
    },
    'leadership-v08-deep-dive-load-shedding': {
      title:'Prioritize essential requests',unit:'requests/s',
      ask:'The service can finish 120 equal-cost requests each second. At what reserve do essential requests start to go unserved?',
      inputs:[['Reserve (requests/s)',20,0,120],['Essential demand (requests/s)',70,0,160],['Optional demand (requests/s)',55,0,160]],
      calculate(reserve,essential,optional){
        const limit=120-reserve, high=Math.min(essential,limit), low=Math.min(optional,limit-high);
        return {bars:[['Admission limit',limit],['Essential admitted',high],['Optional admitted',low]],
          text:'Each second, '+(essential-high)+' essential and '+(optional-low)+' optional requests are declined. The reserve is unavailable to both groups.'};
      }
    },
    'cyber-v06-cybersecurity-asset-inventory': {
      title:'Reconcile two asset lists',unit:'IDs',
      ask:'Keep the shared count fixed. Which list changes if you identify a device that only appears in the observations?',
      inputs:[['In both lists',96,0,150],['Registered only',4,0,50],['Observed only',6,0,50]],
      calculate(both,a,b){
        return {bars:[['Registered',both+a],['Observed',both+b],['Distinct',both+a+b]],
          text:'Count each shared ID once. '+(both+a)+' + '+(both+b)+' − '+both+' = '+(both+a+b)+' distinct IDs. Investigate '+(a+b)+' unmatched IDs.'};
      }
    },
    'cyber-v08-deep-dive-cybersecurity-risk-communication': {
      title:'Size the manual fallback',unit:'bookings',
      ask:'How many bookings will wait during the outage? Assume constant demand, no cancellations and no initial backlog.',
      inputs:[['Bookings per hour',40,0,100],['Outage (hours)',2,1,12],['Manual capacity per hour',15,0,100]],
      calculate(d,t,r){
        const handled=Math.min(d,r)*t, remaining=d*t-handled;
        return {bars:[['Received',d*t],['Processed',handled],['Waiting',remaining]],
          text:d*t+' received − '+handled+' processed = '+remaining+' waiting. Verify the manual rate in a timed exercise before relying on it.'};
      }
    },
    'cyber-ransomware-recovery': {
      title:'Can the service meet both recovery goals?',unit:'min',
      ask:'Compare the interruption with the recovery time objective (RTO) and the age of the last usable data at the interruption with the recovery point objective (RPO).',
      inputs:[['Interruption (min)',35,0,120],['Time target (min)',45,0,120],['Data gap (min)',20,0,120],['Data target (min)',15,0,120]],
      calculate(t,rto,gap,rpo){
        const status=(a,b)=>a===b?'met exactly':a<b?'met with '+(b-a)+' min to spare':'missed by '+(a-b)+' min';
        return {bars:[['Interruption',t],['RTO',rto],['Data gap',gap],['RPO',rpo]],text:'RTO '+status(t,rto)+'. RPO '+status(gap,rpo)+'.'};
      }
    },
    'physics-power': {
      title:'Lift the load faster',unit:'W',
      ask:'What changes when you halve the lift time? Use g = 9.8 m/s² and assume the load starts and ends at rest.',
      inputs:[['Mass (kg)',10,1,60],['Height (m)',1.5,0.5,10,0.5],['Time (s)',1.5,0.5,20,0.5],['Efficiency (%)',70,10,100]],
      calculate(m,h,t,e){
        const energy=m*9.8*h, output=energy/t, input=output*100/e;
        return {bars:[['Average useful power',output],['Average input power',input],['Average losses',e===100?0:input-output]],
          text:'Energy gained = '+fmt(energy)+' J. Divide by '+t+' s for average useful power, then divide by '+fmt(e/100)+' for input power.'};
      }
    },
    'math-v06-vector-addition': {
      title:'Distance and displacement',unit:'m',
      ask:'The first leg runs east. Move the second leg west (negative) or east (positive). Can you return to your starting point?',
      inputs:[['First leg east (m)',6,0,15],['Second leg east (m)',-3,-15,15],['Second leg north (m)',4,-15,15]],
      calculate(x,a,b){
        const distance=x+Math.hypot(a,b), net=Math.hypot(x+a,b);
        return {bars:[['Path length',distance],['Displacement magnitude',net]],
          text:'Net displacement = ('+(x+a)+', '+b+') m. The path exceeds its magnitude by '+fmt(Math.max(0,distance-net))+' m.'};
      }
    },
    'math-dot-product': {
      title:'Project motion onto a lane',unit:'m',
      ask:'The lane points along the unit vector (0.6, 0.8). Find a nonzero displacement with zero motion along the lane.',
      inputs:[['East component (m)',5,-20,20],['North component (m)',0,-20,20]],
      calculate(x,y){
        const along=(6*x+8*y)/10, side=(8*x-6*y)/10;
        return {bars:[['Full length',Math.hypot(x,y)],['Along lane, magnitude',Math.abs(along)],['Across lane, magnitude',Math.abs(side)]],
          text:'Signed projection = 0.6 × ('+x+') + 0.8 × ('+y+') = '+fmt(along)+' m. '+(along===0?'There is no motion along the lane.':along>0?'Motion is forward along the lane.':'Motion is backward along the lane.')};
      }
    },
    'software-idempotency': {
      title:'Repeat a request after losing a reply',unit:'copies',
      ask:'Both operations start from the same quantity. Compare “set to one more than the original” with “add one” when the same request arrives several times.',
      inputs:[['Original quantity',3,0,20],['Deliveries',2,1,10]],
      calculate(n,r){
        return {bars:[['Initially',n],['Set to '+(n+1),n+1],['Add one each time',n+r]],
          text:'The repeated additions produce '+(r-1)+(r===2?' extra copy':' extra copies')+' relative to setting the quantity. Assume all deliveries take effect in order.'};
      }
    },
    'software-feature-flags': {
      title:'Can a small pilot hide a high failure rate?',unit:'%',
      ask:'Keep each group’s failure rate fixed. Change the pilot share of 10,000 requests and watch the blended rate.',
      inputs:[['Pilot share (%)',5,1,99],['Pilot failures (%)',3,0,20],['Old path failures (%)',1,0,20]],
      calculate(s,p,c){
        const failures=s*p+(100-s)*c;
        return {bars:[['Pilot',p],['Old path',c],['All requests',failures/100]],
          text:s*p+' pilot failures + '+(100-s)*c+' old path failures = '+failures+' failures. The blended rate weights each group by its share of traffic.'};
      }
    },
    'cloud-v06-lab-kubernetes-resource-scheduling': {
      title:'Find a node that fits',unit:'%',
      ask:'In this two-node example, after existing requests, A has 3 CPU and 2 GiB left to allocate. B has 1 CPU and 7 GiB left. Both requests must fit on one node. Other scheduling rules are excluded.',
      inputs:[['Requested CPU',2,0.5,4,0.5],['Requested memory (GiB)',4,1,8]],
      calculate(cpu,mem){
        const a=cpu<=3 && mem<=2, b=cpu<=1 && mem<=7;
        return {bars:[['A · CPU requested',cpu/3*100],['A · memory requested',mem/2*100],['B · CPU requested',cpu*100],['B · memory requested',mem/7*100]],
          text:'Each percentage is relative to the remaining allocatable amount. Above 100% exceeds it. '+(a && b?'Both nodes fit.':a?'Only A fits.':b?'Only B fits.':'Neither node fits.')};
      }
    },
    'advanced-amdahl': {
      title:'Which optimization saves more time?',unit:'s',
      ask:'The baseline is 20 s decoding, 60 s filtering and 20 s exporting. Compare two separate upgrades, each affecting only one stage.',
      inputs:[['Decoding speedup (×)',10,1,20],['Filtering speedup (×)',2,1,20]],
      calculate(d,f){
        const a=80+20/d,b=40+60/f;
        return {bars:[['Baseline',100],['Upgrade decoding',a],['Upgrade filtering',b]],
          text:'Whole-job speedup is '+fmt(100/a)+'× with faster decoding and '+fmt(100/b)+'× with faster filtering. Unchanged stages still take their original time.'};
      }
    },
    'advanced-memory-bandwidth': {
      title:'Transfer a block of data',unit:'ns',
      ask:'Compare transfer times before and after doubling bandwidth. Assume one fixed delay per block and decimal GB/s.',
      inputs:[['Block size (bytes)',64,64,16384,64],['Fixed delay (ns)',80,0,200],['Bandwidth (GB/s)',16,1,128]],
      calculate(bytes,delay,b){
        return {bars:[['Fixed delay',delay],['Original time',delay+bytes/b],['Double bandwidth',delay+bytes/(2*b)]],
          text:'At '+b+' bytes/ns, moving '+bytes+' bytes takes '+fmt(bytes/b)+' ns beyond the fixed delay. Doubling bandwidth saves '+fmt(bytes/(2*b))+' ns.'};
      }
    },
    'advanced-roofline': {
      title:'Locate the performance limit',unit:'GFLOP/s',
      ask:'The model uses floating-point operations per byte moved. Which hardware upgrade can raise this bound?',
      inputs:[['Intensity (FLOP/byte)',2,0.5,16,0.5],['Bandwidth (GB/s)',100,10,400,10],['Compute peak (GFLOP/s)',800,100,2000,100]],
      calculate(i,b,p){
        return {bars:[['Compute ceiling',p],['Bandwidth ceiling',b*i],['Attainable bound',Math.min(p,b*i)]],
          text:'The ceilings meet at '+fmt(p/b)+' FLOP/byte. '+(b*i===p?'At the ridge both ceilings must rise to improve the bound.':b*i<p?'Bandwidth sets the bound.':'Compute sets the bound.')+' Actual throughput can be lower.'};
      }
    }
  };
  // The same serial expectation applies in a program cache and a CPU cache.
  for (const [id,unit,hit,miss,penalty] of [['software-caching','ms',2,10,50],['advanced-cache-latency','ns',2,5,80]]) {
    experiments[id]={
      title:'What does a miss cost?',unit,
      ask:'Each read pays the lookup cost. A miss adds another wait. What miss rate makes the extra wait as large as the lookup on average?',
      inputs:[['Lookup ('+unit+')',hit,1,20],['Miss rate (%)',miss,0,100,0.1],['Extra wait on a miss ('+unit+')',penalty,0,200]],
      calculate(time,rate,extra){
        const wait=rate*extra/100;
        const crossover=extra<time?'Even at a 100% miss rate the average extra wait stays below lookup cost.':
          'They are equal at a miss rate of about '+fmt(100*time/extra)+'%.';
        return {bars:[['Lookup',time],['Average extra wait',wait],['Mean per read',time+wait]],
          text:'Mean time per read = '+time+' + '+fmt(rate/100)+' × '+extra+' = '+fmt(time+wait)+' '+unit+'. '+crossover+' Assume serial reads with no overlap.'};
      }
    };
  }
  function model(l) {return experiments[parent(l).id];}

  // The new settings are intentionally separate from the live sliders until
  // the learner chooses to plot them. Each row contains inputs and the answer.
  const challenges={
    'physics-kinematics':[
      'How far has the shuttle traveled along its path?', 'm',
      'The turnaround time is initial speed divided by the acceleration magnitude. Add the magnitudes of the areas above and below zero on the velocity graph.',
      [[6,3,4,12],[4,1,3,7.5],[4,2,5,13]]],
    'physics-newton':[
      'What is the magnitude of the loaded acceleration?', 'm/s²',
      'Take the absolute difference between the push and 6 N, then divide by the combined mass.',
      [[5,26,5,2],[4,2,4,0.5],[6,6,1,0]]],
    'physics-torque':[
      'How much torque does the 60 N pull supply before subtracting the load?', 'N·m',
      'Multiply 60 N by the radius and the sine of the angle in degrees.',
      [[0.5,30,16,15],[0.8,90,35,48],[1,180,6,0]]],
    'physics-kirchhoff':[
      'What current passes through the shared resistor?', 'A',
      'The equivalent branch resistance is A × B ÷ (A + B). Add the shared resistance, then divide the source voltage by that total.',
      [[18,3,6,6,3],[10,2,4,4,2.5],[12,1,3,6,4]]],
    'physics-v06-lab-explore-wave-interference':[
      'What is the peak amplitude of the combined wave?', 'mm',
      'Add amplitudes in phase, use their absolute difference at 180°, and use the Pythagorean theorem at 90°.',
      [[4,4,180,0],[3,4,90,5],[5,7,0,12]]],
    'physics-gravity':[
      'What gravitational force acts on the mass at altitude?', 'N',
      'Add altitude to 6,000 km before squaring the ratio of surface radius to the new distance. Multiply by the surface weight.',
      [[10,6000,25],[9,12000,10],[20,18000,12.5]]],
    'physics-angular-momentum':[
      'How much rotational kinetic energy remains after the change?', 'J',
      'Multiply initial inertia by initial angular speed. Square this conserved momentum and divide by twice the final inertia.',
      [[3,4,6,12],[5,2,4,12.5],[8,3,2,144]]],
    'physics-v08-deep-dive-gravitational-potential-energy-near-earth':[
      'How much gravitational potential energy does the load gain?', 'J',
      'Use 9.8 m/s² times mass times the height above the starting point at 1 m.',
      [[2,4,6,58.8],[3,1,2,0],[5,1.5,0,24.5]]],
    'physics-v08-evidence-lab-gravitational-potential-energy-near-earth':[
      'What is the gravitational energy gain at the peak?', 'J',
      'Compute the vertical component with the sine of the elevation. Square it and multiply by half the mass.',
      [[2,10,30,25],[1,12,45,36],[4,8,90,128]]],
    'physics-v08-deep-dive-doppler-effect':[
      'What frequency does the listener hear as the source recedes?', 'Hz',
      'Multiply the emitted frequency by the speed of sound, then divide by the sum of sound speed and source speed.',
      [[480,330,30,440],[420,300,50,360],[400,320,80,320]]],
    'physics-v08-evidence-lab-wave-speed-frequency-wavelength':[
      'What is the measured wave speed?', 'm/s',
      'Convert centimeters to meters and milliseconds to seconds. Divide spacing by period.',
      [[2,68,340],[5,150,300],[1.5,48,320]]],
    'math-derivatives':[
      'What is the instantaneous velocity at the start time?', 'm/s',
      'Differentiate the quadratic position to get 4t + 1. The forward interval affects only the average.',
      [[0,2,1],[5,0.5,21],[9,0.1,37]]],
    'math-integral':[
      'How many liters remain in the tank?', 'L',
      'Integrate the signed flow through time t to get 4t − t². Add the starting volume.',
      [[12,2,16],[8,4,8],[5,5,0]]],
    'math-v06-radians':[
      'How long is the arc, to the nearest 0.001 m?', 'm',
      'Convert degrees to radians with π ÷ 180. Convert centimeters to meters, multiply, then round once.',
      [[20,180,0.628],[10,90,0.157],[40,360,2.513]]],
    'math-v06-unit-circle-coordinates':[
      'How high is the tip above the floor?', 'm',
      'Multiply the arm length by the sine of the angle, retaining the sign. Add the 3 m pivot height.',
      [[1,210,2.5],[3,270,0],[2.5,90,5.5]]],
    'math-v06-exponential-functions':[
      'How many units remain after the last stage?', 'units',
      'Write the retained percentage as a decimal and raise it to the number of stages. Multiply the starting amount by that factor.',
      [[80,50,3,10],[100,90,3,72.9],[160,75,2,90]]],
    'math-v06-lab-explore-dot-product-geometry':[
      'What is the squared distance between the arrow tips?', 'm²',
      'Subtract east components, then north components. Square the two differences and add.',
      [[2,3,2,3,0],[3,4,0,0,25],[-2,1,2,-2,25]]],
    'math-v08-deep-dive-random-variable':[
      'What percentage of pairs have exactly one failed part?', '%',
      'Multiply each failure probability by the other pass probability. Add the two results and express the sum as a percentage.',
      [[50,50,50],[100,20,80],[30,10,34]]],
    'math-v08-deep-dive-exponential-function':[
      'What does the sensor display?', 'units',
      'Halve the signal for every six minutes elapsed and then add the full background.',
      [[120,12,6,72],[90,5,12,27.5],[40,15,18,20]]],
    'math-v06-determinants':[
      'What is the area of the transformed unit square?', 'square units',
      'Compute the main diagonal product minus the other diagonal product. Report the absolute value.',
      [[2,4,1,3,2],[0,3,2,0,6],[-1,2,2,-4,0]]],
    'math-v08-deep-dive-quadratic-function':[
      'By how many meters does the highest sample miss the true peak?', 'm',
      'Divide the initial speed by ten to locate the vertex time. Find the nearest sample time, square the difference and multiply by five.',
      [[10,0.5,0],[12,1,0.2],[25,2,1.25]]],
    'math-v08-deep-dive-system-of-linear-equations':[
      'How many parts did machine B produce?', 'parts',
      'Subtract twice the total number of parts from the meter reading. Divide the excess by the 3 Wh difference.',
      [[50,145,15],[20,40,0],[80,400,80]]],
    'math-v08-deep-dive-definite-integral':[
      'What is the difference between the right sum and the left sum?', 'MB',
      'Multiply the width of one interval by the final rate t². The starting rate is zero.',
      [[4,8,8],[6,9,24],[5,10,12.5]]],
    'advanced-pipeline':[
      'When does the last instruction finish, including all stalls?', 'ns',
      'Add stages, instructions after the first, and stall cycles. Multiply by cycle time.',
      [[4,10,2,0,26],[6,1,4,2,32],[1,20,3,4,72]]],
    'advanced-simd':[
      'How many lane slots are masked?', 'lane slots',
      'Round the number of groups up. Multiply by the lane count and subtract the readings.',
      [[24,8,0],[3,16,13],[71,4,1]]],
    'advanced-v06-cuda-grids-and-blocks':[
      'How many threads must skip the access?', 'threads',
      'Round pixels divided by block size up to a whole block count. Subtract pixels from the resulting thread total.',
      [[129,128,127],[320,64,0],[501,96,75]]],
    'advanced-v06-cuda-managed-memory-migration':[
      'How much traffic results from reading on the CPU after every pass?', 'KiB',
      'Each pass transfers the entire image twice. Multiply pages by page size and twice the pass count.',
      [[4,16,3,384],[6,32,1,384],[12,64,4,6144]]],
    'advanced-v06-cuda-warp-execution':[
      'How many warp instructions does the mixed layout issue?', 'instructions',
      'Each of the two warps issues both paths. Add the two path lengths and double the sum.',
      [[3,7,20],[1,4,10],[12,10,44]]],
    'advanced-v07-context-switch':[
      'How much time passes from the start of A until A resumes?', 'µs',
      'Include the execution intervals of both tasks and a switch in each direction.',
      [[10,12,3,28],[20,20,0,40],[50,25,8,91]]],
    'lab-parallel-thinking':[
      'When does the map finish with three workers?', 's',
      'All three layers run concurrently between the shared stages. Add four seconds to the longest layer duration.',
      [[8,5,4,12],[2,7,3,11],[4,4,10,14]]],
    'advanced-v05-checkpoint-restart':[
      'How many minutes does the run take including all overhead?', 'min',
      'Start with 101 minutes for execution and restart. Add repeated steps since the last save, plus the cost of saves through step 99.',
      [[42,10,1,112],[50,25,3,110],[99,100,1,200]]],
    'software-sql-joins':[
      'How many rows does the left join return?', 'rows',
      'Each person contributes the greater of one row or their registration count.',
      [[0,0,0,3],[2,0,4,7],[1,3,4,8]]],
    'software-queue':[
      'At what time does C finish?', 's',
      'The earlier of A and B frees a worker. Add C’s duration to that time.',
      [[7,3,8,11],[4,4,5,9],[1,9,2,3]]],
    'software-v06-lab-read-a-postgresql-query-plan':[
      'How many rows does the inner scan emit across all loops?', 'rows',
      'Multiply the observed rows per loop by the number of loops. The estimate is a comparison.',
      [[100,2,5,500],[12,3,0,0],[250,4,2,500]]],
    'software-observability-code':[
      'How many series appear with a unique request ID on every call?', 'series',
      'Each ID appears with exactly one route and one outcome, so it identifies one distinct combination per call.',
      [[8,4,1200,1200],[6,5,20,20],[2,3,500,500]]],
    'software-message-queues':[
      'How many redundant writes does the check avoid?', 'writes',
      'Keep the first successful write for each version. Multiply the remaining deliveries per version by the version count.',
      [[3,4,9],[5,1,0],[8,3,16]]],
    'software-arrays-linked':[
      'How many existing elements must shift?', 'elements',
      'Count the elements beginning at the insertion index and ending at the original last index.',
      [[10,0,10],[14,14,0],[21,8,13]]],
    'software-tree':[
      'How many nodes does the middle-first search visit?', 'comparisons',
      'Begin at the lower middle of 1 through n. Compare once, then repeat on the remaining left or right range until you find the key or exhaust the range.',
      [[15,8,1],[7,2,2],[8,9,4]]],
    'cloud-dns-resolution':[
      'How many seconds remain on the original cached entry?', 's',
      'Subtract the query time from the original TTL with a minimum of zero. An upstream change does not restart that timer.',
      [[300,100,250,50],[120,100,160,0],[500,350,250,250]]],
    'cloud-observability-signals':[
      'How many milliseconds of the parent remain outside both spans?', 'ms',
      'Subtract the overlap from 320 ms to get the union of the spans. Subtract that union from the parent duration.',
      [[400,20,240],[500,120,240],[320,0,140]]],
    'cloud-backup-321':[
      'How many hours of changes could be missing after loss of the studio?', 'hours',
      'Convert each day to 24 hours and add the extra hours. Both local copies are unavailable.',
      [[2,1,3,27],[8,0,5,5],[21,7,12,180]]],
    'cloud-v05-opentelemetry-signals':[
      'How many of the six varied loads meet the target?', 'loads',
      'Count times at or below the target in the original list. The comparison loads belong to a separate sample.',
      [[80,90,3],[160,110,5],[40,80,1]]],
    'cloud-v07-lab-calculate-hpa-replica-targets':[
      'How many replicas does the simplified rule select?', 'replicas',
      'Multiply the current count by current utilization divided by target utilization. Round up before applying the maximum.',
      [[5,60,50,9,6],[6,90,50,8,8],[8,35,60,10,5]]],
    'leadership-error-budget':[
      'How many more failures fit within the allowance at this fixed volume?', 'requests',
      'Allow one failure for each thousand eligible requests. Subtract failures already counted and report zero when over budget.',
      [[90,45,45],[150,160,0],[400,270,130]]],
    'leadership-v08-deep-dive-toil':[
      'How many minutes of weekly work does automation save? Enter zero if it saves no time.', 'min/week',
      'Compute six times the number of checks. Subtract both weekly costs. The build time is a separate one-time investment.',
      [[40,60,20,160],[10,50,20,0],[20,15,15,90]]],
    'leadership-v08-deep-dive-business-impact-analysis':[
      'How many minutes before dispatch must identity recovery begin?', 'min',
      'Start from the validation deadline and include every prerequisite duration in the sequence.',
      [[12,30,8,50],[20,45,15,80],[15,0,20,35]]],
    'leadership-v08-deep-dive-contingency-plan-testing':[
      'How many minutes late is the verified booking? Enter zero if it is on time.', 'min',
      'Include all three measured stages. Subtract the thirty-minute target and keep only a positive overrun.',
      [[2,21,7,0],[8,30,2,10],[4,27,6,7]]],
    'cyber-v08-evidence-lab-csf-protect-function':[
      'How many active approvers still need a review?', 'accounts',
      'Subtract distinct reviewed active accounts from the active roster of twenty. Neither excluded group increases coverage.',
      [[19,2,4,1],[20,0,3,0],[11,5,4,9]]],
    'leadership-v06-queue-growth-under-overload':[
      'After the burst ends, how many seconds will it take to clear the queue?', 's',
      'Multiply the excess arrival rate by the burst length, then divide by the spare service rate after the burst.',
      [[150,20,90,50,30],[160,15,120,80,15],[110,20,100,90,20]]],
    'leadership-v08-deep-dive-load-shedding':[
      'How many optional requests can be admitted per second?', 'requests/s',
      'Subtract the reserve from 120, then serve essential demand first. Optional admissions cannot exceed demand or fall below zero.',
      [[15,75,60,30],[30,95,25,0],[10,50,35,35]]],
    'cyber-v06-cybersecurity-asset-inventory':[
      'How many distinct IDs are present?', 'IDs',
      'Add the three disjoint groups. Shared IDs already appear once in the first group.',
      [[80,5,8,93],[92,0,3,95],[60,13,7,80]]],
    'cyber-v08-deep-dive-cybersecurity-risk-communication':[
      'How many bookings are waiting when normal service returns?', 'bookings',
      'Use the hourly shortfall times the outage length. Extra capacity cannot produce a negative backlog.',
      [[60,3,25,105],[40,2,45,0],[25,4,16,36]]],
    'cyber-ransomware-recovery':[
      'By how many minutes does the data gap exceed its target? Enter zero when it meets the target.', 'min',
      'Compare the data gap to the RPO. The interruption length is a separate measure.',
      [[25,30,40,25,15],[60,45,12,15,0],[20,20,32,30,2]]],
    'physics-power':[
      'What average input power does the lift require?', 'W',
      'Multiply mass by 9.8 and height. Divide by seconds and then by efficiency as a decimal.',
      [[10,2,4,50,98],[20,1.5,3,80,122.5],[12,2,2,60,196]]],
    'math-v06-vector-addition':[
      'What is the magnitude of the net displacement?', 'm',
      'Add the two eastward components with their signs. Use this sum and the northward component as the legs of a right triangle.',
      [[7,-4,4,5],[6,-6,0,0],[3,2,-12,13]]],
    'math-dot-product':[
      'What is the signed projection along the lane? Use a minus sign for backward motion.', 'm',
      'Multiply east by 0.6 and north by 0.8, then add the signed results. The bar shows only the magnitude.',
      [[-4,3,0],[-3,-4,-5],[8,4,8]]],
    'software-idempotency':[
      'How many copies are in the collection after all “add one” requests?', 'copies',
      'Start at the original quantity and count each delivery once.',
      [[4,3,7],[0,7,7],[10,5,15]]],
    'software-feature-flags':[
      'What percentage of all requests fail?', '%',
      'Weight each failure rate by the fraction of requests in that group, then add the two contributions.',
      [[20,5,1,1.8],[50,2,4,3],[10,10,0,1]]],
    'cloud-v06-lab-kubernetes-resource-scheduling':[
      'How many nodes could individually fit this request?', 'nodes',
      'Check CPU and memory together against each remaining budget. Count A if both fit within 3 CPU and 2 GiB, and B if both fit within 1 CPU and 7 GiB.',
      [[1,2,2],[0.5,5,1],[2.5,3,0]]],
    'advanced-amdahl':[
      'What is the total run time if only filtering is upgraded?', 's',
      'Leave the two 20 s stages unchanged. Divide the 60 s filtering stage by its speedup.',
      [[5,4,55],[2,3,60],[4,10,46]]],
    'advanced-memory-bandwidth':[
      'What is the total transfer time at the stated bandwidth, before doubling?', 'ns',
      'Divide the number of bytes by bytes per nanosecond, then add the fixed delay.',
      [[256,40,8,72],[1024,60,32,92],[16000,80,16,1080]]],
    'advanced-roofline':[
      'What throughput bound does the model predict?', 'GFLOP/s',
      'Multiply bandwidth by intensity. Choose the lower of this value and the compute peak.',
      [[4,150,800,600],[12,100,500,500],[5,120,600,600]]],
    'software-caching':[
      'What is the mean time per read?', 'ms',
      'Multiply the extra delay by the miss rate as a fraction. Add one lookup per read.',
      [[3,20,30,9],[1,0,50,1],[5,25,70,22.5]]],
    'advanced-cache-latency':[
      'What is the mean time per read?', 'ns',
      'Add the lookup cost to the miss probability times the extra wait.',
      [[2,2.5,80,4],[1,10,40,5],[3,50,30,18]]]
  };
  function challenge(l,number) {
    const id=parent(l).id;
    if(!challenges[id])return null;
    const [question,unit,why,variants]=challenges[id];
    const row=variants[number%variants.length];
    return {question,unit,why,values:row.slice(0,-1),answer:row[row.length-1],count:variants.length};
  }


  window.LearnPractice = {challenge, model, guide, parent, activity, labFor, caseRecord, investigation,
    hasLab:l => labIds.has(l.id), study:l => cases[l.id],
    application, topicVideo, secondExample, guided:l => !!cases[l.id] || !!l.flagship, focused:l => !!topicVideo(l)};
})();
