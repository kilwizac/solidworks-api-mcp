---
type: method
interface: ISimpleFilletFeatureData2
member: Initialize
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features]
---

# ISimpleFilletFeatureData2.Initialize

Initializes this simple fillet feature to the specified type.

## Signature

```csharp
System.Boolean Initialize(System.Int32 FilletType)
```

## Parameters

- `FilletType` (System.Int32): Simple fillet type as defined in swSimpleFilletType_e

## Return Value

True if the simple fillet feature is initialized, false if not

## Remarks

After you initialize this data object with a fillet type, you need to narrow the fillet type by specifying ISimpleFilletFeatureData2::ConicTypeForCrossSectionProfile.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## Examples

See the IPartialEdgeFilletData and ISimpleFilletFeatureData2 introductory examples.
