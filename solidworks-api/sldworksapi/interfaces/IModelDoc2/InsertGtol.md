---
type: method
interface: IModelDoc2
member: InsertGtol
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertGtol

Creates a new geometric tolerance symbol (GTol) in this document.

## Signature

```csharp
System.Object InsertGtol()
```

## Return Value

Newly created GTol

## Remarks

The leader attachment point for the newly created GTol object comes from the selection made before calling this method. The initial location of the symbol is near the selection location. If there is no selection, then the GTol does not have a leader, is free standing, and is initially at the origin of the model or drawing.

This method creates an empty symbol. To fill in the text and symbols of this GTol, use the pointer returned by this method to access the various get and set methods of the IGTol interface, such as IGtol::SetFrameSymbols2 and IGtol::SetFrameValues. Use IGtol::GetAnnotation to retrieve the IAnnotation object.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Insert GTol (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_GTol_Example_CSharp.htm)
- [Insert GTol (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_GTol_Example_VBNET.htm)
- [Insert GTol (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_GTol_Example_VB.htm)

## See Also

- `IModelDoc2.IInsertGtol`
