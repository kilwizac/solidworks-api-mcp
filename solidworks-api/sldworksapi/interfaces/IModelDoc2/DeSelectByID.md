---
type: method
interface: IModelDoc2
member: DeSelectByID
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, selections, ui]
---

# IModelDoc2.DeSelectByID

Removes the selected object from the selection list.

## Signature

```csharp
System.Boolean DeSelectByID(System.String SelID, System.String SelParams, System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `SelID` (System.String): ID of object
- `SelParams` (System.String): Type name of object (uppercase)
- `X` (System.Double): X selection location
- `Y` (System.Double): Z selection location
- `Z` (System.Double): Z selection location

## Return Value

True if object is deselected, false otherwise

## Remarks

See IModelDocExtension::SelectByID2 for more information about selections.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Rotate, Scale, and Copy Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Scale_Copy_Sketch_Example_CSharp.htm)
- [Rotate, Scale, and Copy Sketch (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Scale_Copy_Sketch_Example_VBNET.htm)
- [Rotate, Scale, and Copy Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Scale_Copy_Sketch_Example_VB.htm)
