---
type: method
interface: IWizardHoleFeatureData2
member: ISetFeatureScopeBodies
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IWizardHoleFeatureData2.ISetFeatureScopeBodies

Sets the solid bodies that the Hole Wizard feature affects in the multibody part.

## Signature

```csharp
void ISetFeatureScopeBodies(System.Int32 Count, ref Body2 BodyArr)
```

## Parameters

- `Count` (System.Int32): Number of solid bodies to affect
- `BodyArr` (Body2): Array of solid bodies of size Count

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 206 FCS, Revision Number 14.0

## See Also

- `IWizardHoleFeatureData2.GetFeatureScopeBodiesCount`
- `IWizardHoleFeatureData2.IGetFeatureScopeBodies`
- `IWizardHoleFeatureData2.FeatureScope`
- `IWizardHoleFeatureData2.FeatureScopeBodies`
- `IWizardHoleFeatureData2.Vertex`
- `IWizardHoleFeatureData2.IVertex`
