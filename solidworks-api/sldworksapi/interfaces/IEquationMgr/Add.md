---
type: method
interface: IEquationMgr
member: Add
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [documents]
---

# IEquationMgr.Add

Obsolete. Superseded by IEquationMgr::Add2.

## Signature

```csharp
System.Int32 Add(System.Int32 Index, System.String Equation)
```

## Parameters

- `Index` (System.Int32): Index of the new equation (-1 places it at the end of the list)
- `Equation` (System.String): String containing the equation

## Return Value

Index of the equation; -1 if there was an error

## Remarks

The string specified for the equation argument must be formatted as if entered in the SOLIDWORKS Design user interface (that is, you must embed the names of the dimensions in double quotes). For example:

"N_SPOKES@CirPattern1" = "BARLENGTH@Sketch2" /10

You can also use the Visual Basic IIf function when specifying a model dimension in the equation argument. For example:

"D1@Extrude2" = (IIf("D1@Extrude3">20, 15, 6))+5

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IEquationMgr.Delete`
- `IEquationMgr.GetCount`
- `IEquationMgr.Equation`
- `IEquationMgr.Status`
