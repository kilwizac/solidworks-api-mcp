---
type: property
interface: ISimulationSpringFeatureData
member: FreeLength
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulationSpringFeatureData.FreeLength

Gets or sets the free length (i.e., length to stretch or compress the spring) for the functional expression for this simulation spring feature.

## Signature

```csharp
System.Double FreeLength {get; set;}
```

## Return Value

Free length

## Remarks

The initial distance is the distance between the parts as currently displayed in the graphics area. Call ISimulationSpringFeatureData::UpdateToModelChanges to have the free length dynamically update to model changes while the PropertyManager page is open.

The spring does not exert any force when its length is equal to its free length.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Add Spring to Motion Study (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Spring_to_Motion_Study_Example_CSharp.htm)
- [Add Spring to Motion Study (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Spring_to_Motion_Study_Example_VBNET.htm)
- [Add Spring to Motion Study (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Spring_to_Motion_Study_Example_VB.htm)

## See Also

- `ISimulationSpringFeatureData.ExponentOfDamperForceExpression`
- `ISimulationSpringFeatureData.ExponentOfSpringForceExpression`
- `ISimulationSpringFeatureData.FreeAngle`
- `ISimulationSpringFeatureData.SpringConstant`
