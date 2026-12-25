---
type: method
interface: IDrawingDoc
member: InsertWeldSymbol
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.InsertWeldSymbol

Creates a weld symbol located at the last edge selection.

## Signature

```csharp
void InsertWeldSymbol(System.String Dim1, System.String Symbol, System.String Dim2, System.Boolean Symmetric, System.Boolean FieldWeld, System.Boolean ShowOtherSide, System.Boolean DashOnTop, System.Boolean Peripheral, System.Boolean HasProcess, System.String ProcessValue)
```

## Parameters

- `Dim1` (System.String): First text value to the left of the symbol
- `Symbol` (System.String): Weld symbol name (see Remarks)
- `Dim2` (System.String): Text value to the right of the symbol
- `Symmetric` (System.Boolean): True puts the symbol above and below the horizontal line
- `FieldWeld` (System.Boolean): True puts a flag for field welding
- `ShowOtherSide` (System.Boolean): True puts Dim1, Symbol, and Dim2 on the other side of the horizontal line
- `DashOnTop` (System.Boolean): True puts the dash line on top
- `Peripheral` (System.Boolean): True puts a peripheral symbol
- `HasProcess` (System.Boolean): True uses ProcessValue
- `ProcessValue` (System.String): Process value if HasProcess is set to True

## Remarks

Symbol specifies the weld symbol name. You can find a list of weld symbol names in C:\ProgramData\SolidWorks\SolidWorks 20nn\lang\english\gtol.sym.

The format of Symbol is <Standard-Type>. For example, a JIS seam is <JWELD-JSM>, and an ISO seam is <WELD-JSM>. You must include the right- and left-angle brackets and separate Standard and Type with a hyphen.

## See Also

- `IWeldSymbol`
