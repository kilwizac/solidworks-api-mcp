---
type: method
interface: IModelDoc2
member: IGetLines
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IGetLines

Gets all of the lines in the current sketch.

## Signature

```csharp
System.Double IGetLines()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of doubles (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

The return value is the following array of doubles:

[ LineType, StartPtX, StartPtY, StartPtZ, EndPtX, EndPtY, EndPtZ,... ]

where this array of 7 values repeats itself for each line in the current sketch. The number of doubles returned is (lineCount * 7). To determine the number of lines in the current sketch, use IModelDoc2::GetLineCount.

See swLineTypes_e for valid line types.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.GetLineCount`
- `IModelDoc2.GetLines`
