---
type: method
interface: IEnvironment
member: GetIsBound
returns: void
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [documents]
---

# IEnvironment.GetIsBound

Gets whether the specified geometric tolerance symbol is bound.

## Signature

```csharp
void GetIsBound(System.String SymId, out System.Boolean Retval)
```

## Parameters

- `SymId` (System.String):

  Name of the geometric tolerance symbol formatted as:

  <LibraryName-SymbolName>

  where LibraryName and SymbolName are in the SOLIDWORKS text file C:\ProgramData\SolidWorks\SolidWorks 20nn\lang\english\gtol.sym.

  NOTE: You must include the right- and left-angle brackets and separate LibraryName and SymbolName with a hyphen; for example, <MOD-DEG>.
- `Retval` (System.Boolean): True if the geometric tolerance symbol is bound, false if not

## Remarks

Bound controls the horizontal spacing of a geometric tolerance symbol within a row of text in notes and dimensions.

## Availability

SOLIDWORKS 2017 SP0 and later

## Examples

- [IEnvironment](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEnvironment.html)
