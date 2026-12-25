---
type: method
interface: IBeltChainFeatureData
member: ModifyMemberParameters
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
---

# IBeltChainFeatureData.ModifyMemberParameters

Changes diameter and whether to flip the belt side of the specified pulley component.

## Signature

```csharp
System.Boolean ModifyMemberParameters(System.Object PulleyCompObject, System.Double Diameter, System.Boolean Flip)
```

## Parameters

- `PulleyCompObject` (System.Object): Pulley component
- `Diameter` (System.Double): Diameter > 0.0 to change; 0.0 to not change
- `Flip` (System.Boolean): True to flip the belt side, false to not

## Return Value

True if pulley component successfully modifed, false if not

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30
