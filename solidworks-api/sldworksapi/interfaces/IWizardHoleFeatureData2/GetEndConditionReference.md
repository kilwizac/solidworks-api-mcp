---
type: method
interface: IWizardHoleFeatureData2
member: GetEndConditionReference
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP1
categories: [features]
---

# IWizardHoleFeatureData2.GetEndConditionReference

Gets the reference entity that defines the end condition for this Hole Wizard feature.

## Signature

```csharp
System.Object GetEndConditionReference(out System.Int32 ReferenceType)
```

## Parameters

- `ReferenceType` (System.Int32): Reference type as defined in swSelectionReferenceTypes_e

## Return Value

Reference entity

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 SP1, Revision Number 11.1

## Examples

- [Create Holes Using Hole Wizard and Sketch Points (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Holes_using_Hole_Wizard_and_Sketch_Points_Example_VB.htm)

## See Also

- `IWizardHoleFeatureData2.SetEndConditionReference`
- `IWizardHoleFeatureData2.EndCondition`
- `IWizardHoleFeatureData2.Face`
- `IWizardHoleFeatureData2.IFace`
- `IWizardHoleFeatureData2.IVertex`
- `IWizardHoleFeatureData2.Vertex`
