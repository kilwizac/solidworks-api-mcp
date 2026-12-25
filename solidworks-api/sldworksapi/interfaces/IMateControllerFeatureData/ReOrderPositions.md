---
type: method
interface: IMateControllerFeatureData
member: ReOrderPositions
returns: void
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
---

# IMateControllerFeatureData.ReOrderPositions

Reorders the mate positions in this mate controller.

## Signature

```csharp
void ReOrderPositions(System.Object Positions)
```

## Parameters

- `Positions` (System.Object): Array of re-ordered mate positions

## Remarks

Before calling this method, use IMateControllerFeatureData::GetPositions to get the existing mate positions.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31
