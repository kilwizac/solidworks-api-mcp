---
type: method
interface: IAssemblyDoc
member: CreateSmartComponent
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.CreateSmartComponent

Creates a Smart Component.

## Signature

```csharp
System.Boolean CreateSmartComponent(Component2 ComponentIn, System.Object RelatedComponents, System.Object RelatedFeatures, System.Boolean AutoSizeDiameter, Entity LpMateReference, System.Object BoundingValues)
```

## Parameters

- `ComponentIn` (Component2): IComponent2 to make smart
- `RelatedComponents` (System.Object): Array of the components to associate with the Smart Component
- `RelatedFeatures` (System.Object): Array of the features contained in the components to associate with the Smart Component
- `AutoSizeDiameter` (System.Boolean): True to auto-size a cylindrical Smart Component that has multiple configurations, false to not
- `LpMateReference` (Entity): Concentric mate reference between a cylindrical face or axis and a feature
- `BoundingValues` (System.Object): Array of doubles specifying minimum and maximum diameter values with which each configuration is compatible

## Return Value

True if the Smart Component is created, false if not

## Remarks

For example, a component with these configurations:
- TenInchDiameter
- ThirteenInchDiameter
- TwentyInchDiameter

might have a BoundingValues array of [9,11,12,14,19,21], which specifies a +1 tolerance over each configuration parameter.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15

## Examples

- [Make Smart Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Make_Smart_Component_Example_VB.htm)
- [Make Smart Component With Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Make_Smart_Component_with__Mate_Example_VB.htm)

## See Also

- `IAssemblyDoc.AddSmartComponent`
- `IComponent2.GetSmartComponentData`
- `IComponent2.IsSmartComponent`
- `IComponent2.SetSmartComponentData`
- `ISmartComponentFeatureData`
