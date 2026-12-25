---
type: method
interface: IDrawingDoc
member: GetPenInfo
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.GetPenInfo

Gets information about the pens used in SOLIDWORKS.

## Signature

```csharp
System.Object GetPenInfo()
```

## Return Value

Array containing an array of longs or integers (see Long vs. Integer and see Remarks)

## Remarks

The return value is the following array: [ font, weight, color ]

## See Also

- `IDrawingDoc.IGetPenInfo`
