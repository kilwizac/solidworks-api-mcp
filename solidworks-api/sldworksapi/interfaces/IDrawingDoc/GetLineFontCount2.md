---
type: method
interface: IDrawingDoc
member: GetLineFontCount2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.GetLineFontCount2

Gets the a number line fonts supported by this drawing.

## Signature

```csharp
System.Int32 GetLineFontCount2()
```

## Return Value

Number of line fonts supported by this drawing

## Remarks

Each line font is identified by an index in the range [0, (retval -1) ].

## See Also

- `IDrawingDoc.GetLineFontId`
- `IDrawingDoc.GetLineFontInfo`
- `IDrawingDoc.GetLineFontName2`
- `IDrawingDoc.SetLineColor`
- `IDrawingDoc.SetLineStyle`
- `IDrawingDoc.SetLineWidth`
