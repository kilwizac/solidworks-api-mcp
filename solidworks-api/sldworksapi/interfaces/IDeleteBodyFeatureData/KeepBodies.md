---
type: property
interface: IDeleteBodyFeatureData
member: KeepBodies
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features, geometry]
readonly: false
---

# IDeleteBodyFeatureData.KeepBodies

Gets or sets whether to keep bodies.

## Signature

```csharp
System.Boolean KeepBodies {get; set;}
```

## Return Value

True to keep bodies, false to delete bodies

## Remarks

Call IDeleteBodyFeatureData::Bodies to specify the bodies to keep or delete.

## Availability

SOLIDWORKS 2015 SP0 and later

## Examples

- [IDeleteBodyFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IDeleteBodyFeatureData.html)
