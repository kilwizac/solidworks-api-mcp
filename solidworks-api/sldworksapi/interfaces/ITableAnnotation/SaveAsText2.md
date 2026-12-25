---
type: method
interface: ITableAnnotation
member: SaveAsText2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [dimensions, file-io]
---

# ITableAnnotation.SaveAsText2

Saves this table to a text data file.

## Signature

```csharp
System.Boolean SaveAsText2(System.String FileName, System.String Separator, System.Boolean IncludeHidden)
```

## Parameters

- `FileName` (System.String): Full path and filename of text data file (see Remarks)
- `Separator` (System.String): Character or string to use to separate each of the text within each of the cells in the table in the text file (see Remarks)
- `IncludeHidden` (System.Boolean): True to include text in hidden cells, false to not

## Return Value

True if table is saved as a text file, false if not

## Remarks

FileName should include the path, filename, and filename extension to which to save the table as a text file.

| If a file of the specified name in the specified path... | Then it is... |
|---|---|
| Exists | Overwritten |
| Does not exist | Created |

Separator is typically a single character, but it can be a string. If Separator is empty, then the tab character is used.

NOTE: Although you can save a table as a text file for use with other applications, like Microsoft Excel, you cannot currently import a text file to a table in SOLIDWORKS.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `ITableAnnotation.SaveAsPDF`
- `ITableAnnotation.SaveAsTemplate`
