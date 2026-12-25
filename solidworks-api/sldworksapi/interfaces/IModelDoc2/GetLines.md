---
type: method
interface: IModelDoc2
member: GetLines
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetLines

Gets all of the lines in the current sketch.

## Signature

```csharp
System.Object GetLines()
```

## Return Value

Array of doubles (see Remarks)

## Remarks

The return value is the following array of doubles:

[ LineType, StartPtX, StartPtY, StartPtZ, EndPtX, EndPtY, EndPtZ,... ]

where this array of 7 values repeats itself for each line in the current sketch. The number of doubles returned is (lineCount * 7). To determine the number of lines in the current sketch, use IModelDoc2::GetLineCount.

See swLineTypes_e for valid line types.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.IGetLines`
- `IModelDoc2.GetLineCount`
