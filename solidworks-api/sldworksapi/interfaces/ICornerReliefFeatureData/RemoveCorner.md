---
type: method
interface: ICornerReliefFeatureData
member: RemoveCorner
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# ICornerReliefFeatureData.RemoveCorner

Removes the specified corner from this corner relief feature.

## Signature

```csharp
System.Boolean RemoveCorner(System.Int32 CornerIndex)
```

## Parameters

- `CornerIndex` (System.Int32): One-based index of corner to remove

## Return Value

True if specified corner successfully removed, false if not

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
