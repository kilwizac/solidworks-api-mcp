---
type: property
interface: IAppearanceSetting
member: RoundSharpEdges
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [geometry, ui]
readonly: false
---

# IAppearanceSetting.RoundSharpEdges

Gets or sets the value by which to round sharp edges when rendering a model using a ray-trace rendering engine.

## Signature

```csharp
System.Double RoundSharpEdges {get; set;}
```

## Return Value

Value by which to round sharp edges

## Remarks

This method:
- is only available when a ray-trace rendering engine is loaded.
- does not change model geometry.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0
