---
type: method
interface: IVertex
member: Display
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents, geometry]
---

# IVertex.Display

Highlights the vertex in the specified color.

## Signature

```csharp
void Display(ModelDoc2 TopDoc, System.Int32 Color, System.Double Scale, System.Boolean HighlightState)
```

## Parameters

- `TopDoc` (ModelDoc2): Model in which to display the vertex
- `Color` (System.Int32): COLORREF value for highlighting
- `Scale` (System.Double):

  Radius of the circle used to display the vertex

  NOTE: Vertex is displayed as a circle. By default, the radius is 4 pixels. Therefore, a scale of 1 is equal to 4 pixels.
- `HighlightState` (System.Boolean): True to highlight the vertex, false to not

## Remarks

| If HighlightState set to... | Then the vertex is... |
|---|---|
| True | Highlighted in the color specified for Color |
| False | Hidden and Color is ignored |

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Display Vertices (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Display_Vertices_Example_VB.htm)
