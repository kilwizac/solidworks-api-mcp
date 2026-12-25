---
type: interface
interface: ISwPEClassFactory
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [documents]
---

# ISwPEClassFactory

Allows access to the callback object used by ISwPEManager to send a license key back to SOLIDWORKS for SOLIDWORKS Partner entitlement verification.

## Remarks

This interface provides a callback mechanism in which:
1. SOLIDWORKS requests the partner's key through the add-in by calling ISwPEManager::IdentifyToSW,
2. The partner add-in sends a license key back to SOLIDWORKS in ISwPEClassFactory::SetPartnerKey, and
3. SOLIDWORKS uses the license key to verify the entitlement of the SOLIDWORKS Partner and returns ISwPEToken.

See SOLIDWORKS Partner Program.

## Availability

Listed as new in SOLIDWORKS 2021 SP0 by the release notes.

## Accessors

- `ISwPEManager.IdentifyToSW`
