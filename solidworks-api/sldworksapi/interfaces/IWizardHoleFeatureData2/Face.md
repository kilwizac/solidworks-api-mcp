---
type: property
interface: IWizardHoleFeatureData2
member: Face
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
readonly: false
---

# IWizardHoleFeatureData2.Face

Gets the end-condition face of the Hole Wizard feature.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Object Face {get; set;}
```

## Return Value

Face

## Remarks

To set the end condition to a face, use IWizardHoleFeatureData2::SetEndConditionReference.

See Accessing Selections that Define Features for additional details on using this property

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Holes Using Hole Wizard and Sketch Points (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Holes_using_Hole_Wizard_and_Sketch_Points_Example_VB.htm)

## See Also

- `IWizardHoleFeatureData2.IFace`
- `IWizardHoleFeatureData2.GetEndConditionReference`
- `IWizardHoleFeatureData2.EndCondition`
