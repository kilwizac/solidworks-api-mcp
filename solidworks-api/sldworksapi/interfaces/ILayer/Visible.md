---
type: property
interface: ILayer
member: Visible
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999 SP6
categories: [drawings]
readonly: false
---

# ILayer.Visible

Gets or sets the visibility of this layer.

## Signature

```csharp
System.Boolean Visible {get; set;}
```

## Return Value

True if the layer is visible, false if the layer is not visible (see Remarks)

## Remarks

After setting this property to the opposite state, call ILayer::Printable to check its state, because setting ILayer::Visible might change the state of ILayer::Printable.

To ensure that ILayer::Visible and ILayer::Printable are set to the desired states, perform the following steps in this order:
1. Set ILayer::Visible.
2. Get the state of ILayer::Printable.
3. Set ILayer::Printable if necessary.

## Availability

SOLIDWORKS 99 SP6, datecode 1999355

## Examples

- [Determine if Layer is Visible (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Determine_if_Layer_is_Visible_Example_VB.htm)
- [Get Layers (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Layers_Example_CSharp.htm)
- [Get Layers (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Layers_Example_VBNET.htm)
- [Get Layers (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Layers_Example_VB.htm)
