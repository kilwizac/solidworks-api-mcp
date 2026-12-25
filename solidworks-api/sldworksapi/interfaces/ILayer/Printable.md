---
type: property
interface: ILayer
member: Printable
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [drawings]
readonly: false
---

# ILayer.Printable

Gets and sets whether this layer is printed when the drawing document is printed.

## Signature

```csharp
System.Boolean Printable {get; set;}
```

## Return Value

True if the layer is printable, false if the layer is not visible (see Remarks)

## Remarks

Always call this property after setting ILayer::Visible to the opposite state, because setting ILayer::Visible might change the state of ILayer::Printable. It is not possible to make a layer printable if it is not visible.

To ensure that ILayer::Visible and ILayer::Printable are set to the desired states, perform the following steps in this order:
1. Set ILayer::Visible.
2. Get the state of ILayer::Printable.
3. Set ILayer::Printable if necessary.

## Availability

SOLIDWORKS 2015 SP0 and later

## Examples

- [ILayer](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ILayer.html)
