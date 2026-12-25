---
type: method
interface: IFeatureManager
member: FilletXpertChange
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features]
---

# IFeatureManager.FilletXpertChange

Changes the parameters on the selected filleted faces, regardless of whether the filleted faces were created manually or with FilletXpert, provided that FilletXpert can process them.

## Signature

```csharp
Feature FilletXpertChange(System.Int32 Options, System.Double R1, System.Int32 Ftyp, System.Int32 OverflowType)
```

## Parameters

- `Options` (System.Int32): Feature fillet option as defined in swFeatureFilletOptions_e
- `R1` (System.Double): Radius for uniform radius edge fillet
- `Ftyp` (System.Int32): Type of fillet as defined in swFeatureFilletType_e
- `OverflowType` (System.Int32): Control of fillet overflowing onto adjacent surfaces as defined in swFilletOverFlowType_e

## Return Value

IFeature

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IFeatureManager.FeatureFillet`
- `IFeatureManager.FilletXpertRemove`
