---
type: method
interface: IPackAndGo
member: GetDocumentNamesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# IPackAndGo.GetDocumentNamesCount

Gets the number of documents comprising the model for Pack and Go.

## Signature

```csharp
System.Int32 GetDocumentNamesCount()
```

## Return Value

Number of documents comprising the model

## Remarks

Call this method before calling IPackAndGo::IGetDocumentNames and IPackAndGo::IGetDocumentSaveToNames to determine the size of the array for each method.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Pack and Go an Assembly (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_an_Assembly_Example_CSharp.htm)
- [Pack and Go an Assembly (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_an_Assembly_Example_VBNET.htm)
- [Pack and Go an Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_an_Assembly_Example_VB.htm)
