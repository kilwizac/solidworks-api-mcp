---
type: method
interface: ISketchText
member: GetCoordinates
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [sketches]
---

# ISketchText.GetCoordinates

Gets the position of this sketch text.

## Signature

```csharp
System.Object GetCoordinates()
```

## Return Value

Array of 3 double values, the x,y,z coordinate of the sketch text

## Remarks

To set the position of this sketch text, use ISketchText::SetCoordinates.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [ISketchText](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISketchText.html)

## See Also

- `ISketchText.IGetCoordinates`
