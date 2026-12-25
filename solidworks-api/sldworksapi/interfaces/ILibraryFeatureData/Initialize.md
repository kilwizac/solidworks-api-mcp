---
type: method
interface: ILibraryFeatureData
member: Initialize
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features]
---

# ILibraryFeatureData.Initialize

Initializes a newly created library feature using the specified library part.

## Signature

```csharp
System.Boolean Initialize(System.String FileNameIn)
```

## Parameters

- `FileNameIn` (System.String): Path and filename of the library part

## Return Value

True if the library feature is initialized, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Create Library Feature With References (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Library_Feature_With_References_Example_CSharp.htm)
- [Create Library Feature With References (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Library_Feature_With_References_Example_VBNET.htm)
- [Create Library Feature With References (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Library_Feature_With_References_Example_VB.htm)

## See Also

- `ILibraryFeatureData.LibraryPart`
- `ILibraryFeatureData.LinkToLibraryPart`
