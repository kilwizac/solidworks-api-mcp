---
type: method
interface: IBeltChainFeatureData
member: GetMemberIndex
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# IBeltChainFeatureData.GetMemberIndex

Gets the index of the specified pulley member.

## Signature

```csharp
System.Int32 GetMemberIndex(System.Object PulleyCompObject)
```

## Parameters

- `PulleyCompObject` (System.Object): Pulley component

## Return Value

Zero-based index value

## Remarks

To specify PulleyCompObject, use IBeltChainFeatureData::PulleyComponents.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
