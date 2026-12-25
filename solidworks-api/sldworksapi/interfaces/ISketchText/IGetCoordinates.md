---
type: method
interface: ISketchText
member: IGetCoordinates
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [sketches]
---

# ISketchText.IGetCoordinates

Gets the position of this sketch text.

## Signature

```csharp
System.Double IGetCoordinates()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of 3 double values, the x,y,z coordinate of the sketch text

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

To set the position of this sketch text, use ISketchText::SetCoordinates.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISketchText.GetCoordinates`
