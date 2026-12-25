---
type: method
interface: IDrawingDoc
member: CreateText2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.CreateText2

Creates a note containing the specified text at a given location.

## Signature

```csharp
System.Object CreateText2(System.String TextString, System.Double TextX, System.Double TextY, System.Double TextZ, System.Double TextHeight, System.Double TextAngle)
```

## Parameters

- `TextString` (System.String): User input text
- `TextX` (System.Double): X text location in meters (see Remarks)
- `TextY` (System.Double): Y text location in meters (see Remarks)
- `TextZ` (System.Double): Z text location in meters (see Remarks)
- `TextHeight` (System.Double): Text height in meters
- `TextAngle` (System.Double): Text angle for rotated text in radians

## Return Value

Newly created note

## Remarks

The location specifies the position of the upper-left corner of the box containing the text with respect to the lower-left corner of the drawing.

## See Also

- `IDrawingDoc.ICreateText2`
