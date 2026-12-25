---
type: method
interface: ICornerReliefFeatureData
member: GetCornerAtIndex
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# ICornerReliefFeatureData.GetCornerAtIndex

Gets the corner at the specified index of this corner relief feature.

## Signature

```csharp
System.Int32 GetCornerAtIndex(System.Int32 CornerIndex, out System.Object Corner)
```

## Parameters

- `CornerIndex` (System.Int32): One-based index of corner to retrieve
- `Corner` (System.Object): ISMCornerReliefData

## Return Value

Error code as defined by swCornerReliefError_e

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## Examples

See the ICornerReliefFeatureData examples.
