---
type: property
interface: IToolingSplitFeatureData
member: InterlockSurface
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IToolingSplitFeatureData.InterlockSurface

Gets or sets whether to create an interlock surface for this tooling split feature.

## Signature

```csharp
System.Boolean InterlockSurface {get; set;}
```

## Return Value

True to create an interlock surface, false to not

## Remarks

If this property is set to true, then you can specify a draft angle for the interlock surface.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 SP0 and later

## Examples

- [IToolingSplitFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IToolingSplitFeatureData.html)
