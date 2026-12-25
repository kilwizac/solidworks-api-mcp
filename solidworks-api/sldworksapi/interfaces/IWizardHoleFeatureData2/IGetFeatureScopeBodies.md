---
type: method
interface: IWizardHoleFeatureData2
member: IGetFeatureScopeBodies
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IWizardHoleFeatureData2.IGetFeatureScopeBodies

Gets the solid bodies that the Hole Wizard feature affects in a multibody part.

## Signature

```csharp
Body2 IGetFeatureScopeBodies(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of solid bodies to affect

## Return Value

- in-process, unmanaged C++: Pointer to an array of solid bodies of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IWizardHoleFeatureData2::GetFeatureScopeBodiesCount to get Count.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IWizardHoleFeatureData2.ISetFeatureScopeBodies`
- `IWizardHoleFeatureData2.AutoSelect`
- `IWizardHoleFeatureData2.FeatureScope`
- `IWizardHoleFeatureData2.FeatureScopeBodies`
