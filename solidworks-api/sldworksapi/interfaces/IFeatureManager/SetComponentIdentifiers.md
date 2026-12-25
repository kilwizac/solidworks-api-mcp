---
type: method
interface: IFeatureManager
member: SetComponentIdentifiers
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2022 SP1
categories: [features]
---

# IFeatureManager.SetComponentIdentifiers

Allows you to specify the primary, (secondary), and < tertiary > elements to display for the components in the FeatureManager design tree.

## Signature

```csharp
System.Int32 SetComponentIdentifiers(System.Int32 Primary, System.Int32 Secondary, System.Int32 Tertiary)
```

## Parameters

- `Primary` (System.Int32): Component identifier as defined by swComponentIdentifier_e
- `Secondary` (System.Int32): Component identifier(s) as defined by swComponentIdentifier_e
- `Tertiary` (System.Int32): Component identifier(s) as defined by swComponentIdentifier_e

## Return Value

Result code as defined by swSetComponentIdentifierResult_e

## Remarks

This method:
- Works in both SOLIDWORKS Design and SOLIDWORKS Design connected to the 3DEXPERIENCE platform.
- Is analogous to right-clicking on the top-level component in the FeatureManager design tree and selecting Tree Display > Component Name and Description.

## Availability

SOLIDWORKS 2022 SP01, Revision Number 30.1

## Examples

- [Example on the help page of IFeatureManager.SetComponentIdentifiers](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFeatureManager~SetComponentIdentifiers.html)

## See Also

- `IFeatureManager.ComponentPrimaryIdentifier`
- `IFeatureManager.ComponentSecondaryIdentifier`
- `IFeatureManager.ComponentTertiaryIdentifier`
