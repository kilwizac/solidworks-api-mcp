---
type: property
interface: ISimpleFilletFeatureData2
member: ReverseFaceNormal
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
readonly: false
---

# ISimpleFilletFeatureData2.ReverseFaceNormal

Gets or sets the Reverse Face Normal option when creating a face fillet between surface bodies.

## Signature

```csharp
System.Boolean ReverseFaceNormal(System.Int32 WhichFaceList) {get; set;}
```

## Parameters

- `WhichFaceList` (System.Int32): Face for Reverse Face Normal option as defined in swSimpleFilletWhichFaces_e

## Return Value

True if the Reverse Face Normal option is enabled, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

See ISimpleFilletFeatureData2 examples.
