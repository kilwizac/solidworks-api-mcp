---
type: method
interface: ISwPEClassFactory
member: SetPartnerKey
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [documents]
---

# ISwPEClassFactory.SetPartnerKey

Sets the license key which SOLIDWORKS uses to verify SOLIDWORKS Partner entitlement.

## Signature

```csharp
System.Int32 SetPartnerKey(System.String StrPartnerEntitlement, out System.Object TokenObject)
```

## Parameters

- `StrPartnerEntitlement` (System.String): License key string (see Remarks)
- `TokenObject` (System.Object): ISwPEToken (for future use only - see Remarks)

## Return Value

Return code as defined by swPartnerEntitlementStatus_e

## Remarks

When this method is called, SOLIDWORKS compares the registry against these values in the license key specified in StrPartnerEntitlement:
- SOLIDWORKS Partner entitlement
- SOLIDWORKS version
- Add-in name
- Add-in GUID
- Expiration date

See SOLIDWORKS Partner Program.

TokenObject is for future use only.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29
