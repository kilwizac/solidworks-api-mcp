---
type: property
interface: ISimulationSpringFeatureData
member: SpringConstant
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulationSpringFeatureData.SpringConstant

Gets or sets the strength of this simulation spring feature.

## Signature

```csharp
System.Double SpringConstant {get; set;}
```

## Return Value

Strength

## Remarks

Springs apply a force to a component. A spring with a higher spring constant moves a component faster than a spring with a lower spring constant. A component with a smaller mass moves faster than a component with a larger mass when acted upon by an equal strength spring.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISimulationSpringFeatureData.ExponentOfDamperForceExpression`
- `ISimulationSpringFeatureData.ExponentOfSpringForceExpression`
- `ISimulationSpringFeatureData.FreeAngle`
- `ISimulationSpringFeatureData.FreeLength`
