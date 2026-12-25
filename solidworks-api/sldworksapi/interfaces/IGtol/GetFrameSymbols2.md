---
type: method
interface: IGtol
member: GetFrameSymbols2
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 1999
categories: [dimensions]
---

# IGtol.GetFrameSymbols2

Obsolete. Superseded by IGtol::GetFrameSymbols3.

## Signature

```csharp
System.Object GetFrameSymbols2(System.Int16 FrameNumber)
```

## Parameters

- `FrameNumber` (System.Int16): Frame number to examine (1 or 2)

## Return Value

Array (see Remarks)

## Remarks

The return array is an array of six strings in the following format:

retval[0] = Geometric tolerance symbol

retval[1] = Material condition symbol for first tolerance value

retval[2] = Material condition symbol for second tolerance value

retval[3] = Material condition symbol for datum1

retval[4] = Material condition symbol for datum2

retval[5] = Material condition symbol for datum3

The character strings returned in the array correspond to symbols defined in C:\ProgramData\SolidWorks\SolidWorks 20nn\lang\english\gtol.sym. The format of each string is <LibraryName-SymbolName> (for example, <GTOL-ANGULAR>, which is the angularity symbol from the ASME Geometric Tolerancing Symbols library).

Use this method with IGtol::GetFrameDiameterSymbols, which determines whether diameter symbols are displayed.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IGtol.GetFrameCount`
- `IGtol.GetFrameDiameterSymbols`
- `IGtol.GetFrameValues`
- `IGtol.IGetFrameDiameterSymbols`
- `IGtol.IGetFrameSymbols2`
- `IGtol.IGetFrameValues`
- `IGtol.SetFrameSymbols2`
- `IGtol.SetFrameValues`
