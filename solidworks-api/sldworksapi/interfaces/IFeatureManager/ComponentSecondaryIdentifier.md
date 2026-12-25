---
type: property
interface: IFeatureManager
member: ComponentSecondaryIdentifier
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2022 SP1
categories: [features]
readonly: true
---

# IFeatureManager.ComponentSecondaryIdentifier

Gets the secondary element(s) displayed for the components in the FeatureManager design tree.

## Signature

```csharp
System.Int32 ComponentSecondaryIdentifier {get;}
```

## Return Value

Secondary identifier(s) as defined by swComponentIdentifier_e

## Remarks

This property works in both SOLIDWORKS Design and SOLIDWORKS Design connected to the 3DEXPERIENCE platform.

## Availability

SOLIDWORKS 2022 SP01, Revision Number 30.1

## See Also

- `IFeatureManager.SetComponentIdentifiers`
