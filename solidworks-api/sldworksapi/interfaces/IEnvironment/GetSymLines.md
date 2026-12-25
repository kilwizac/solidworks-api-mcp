---
type: method
interface: IEnvironment
member: GetSymLines
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IEnvironment.GetSymLines

Gets an array that defines all lines in the specified geometric tolerance symbol.

## Signature

```csharp
System.Object GetSymLines(System.String SymId)
```

## Parameters

- `SymId` (System.String):

  Name of the geometric tolerance symbol formatted as:

  <LibraryName-SymbolName>

  where LibraryName and SymbolName are in the SOLIDWORKS text file C:\ProgramData\SolidWorks\SolidWorks 20nn\lang\english\gtol.sym.

  NOTE: You must include the right- and left-angle brackets and separate LibraryName and SymbolName with a hyphen; for example, <MOD-DEG>.

## Return Value

Array (see Remarks)

## Remarks

Each line in the geometric tolerance symbol is defined by two points. The size of the array returned by this method is based on the number of lines within this geometric tolerance symbol. You can determine this number using the return value line count from IEnvironment::GetSymEdgeCounts.

The format of return value is the following array of doubles (in this example, for the ith line):

retval[6 * i + 0] = x coordinate of first point

retval[6 * i + 1] = y coordinate of first point

retval[6 * i + 2] = z coordinate of first point

retval[6 * i + 3] = x coordinate of second point

retval[6 * i + 4] = y coordinate of second point

retval[6 * i + 5] = z coordinate of second point

## Examples

- [IEnvironment](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEnvironment.html)

## See Also

- `IEnvironment.IGetSymLines`
