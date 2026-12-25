---
type: method
interface: ISwPEManager
member: IdentifyToSW
returns: void
docset: swpublished
deprecated: false
since_version: 2021 SP0
categories: [documents]
---

# ISwPEManager.IdentifyToSW

Sends the specified callback object to the SOLIDWORKS Partner add-in, requesting a license key.

## Signature

```csharp
void IdentifyToSW(System.Object ClassFactory)
```

## Parameters

- `ClassFactory` (System.Object): Pointer to the ISwPEClassFactory dispatch object

## Remarks

After receiving the ClassFactory dispatch object, the partner add-in calls ISwPEClassFactory::SetPartnerKey to send SOLIDWORKS a license key. SOLIDWORKS uses the partner key to verify entitlement of the SOLIDWORKS Partner.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29
