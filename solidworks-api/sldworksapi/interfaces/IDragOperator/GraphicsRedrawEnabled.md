---
type: property
interface: IDragOperator
member: GraphicsRedrawEnabled
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP4
categories: [assemblies]
readonly: false
---

# IDragOperator.GraphicsRedrawEnabled

Gets or sets whether or not to update the graphics display after moving components.

## Signature

```csharp
System.Boolean GraphicsRedrawEnabled {get; set;}
```

## Return Value

True to update the graphics display after moving components, false to not

## Remarks

If this property is set to false, call IModelDoc2::GraphicsRedraw2 when you want to update the graphics display. This property is set to True by default.

## Availability

SOLIDWORKS 2004 SP4, Revision Number 12.4
