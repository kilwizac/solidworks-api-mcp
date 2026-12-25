---
type: method
interface: ISldWorks
member: IsSame
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, documents, ui]
---

# ISldWorks.IsSame

Gets whether the two specified objects are the same object.

## Signature

```csharp
System.Int32 IsSame(System.Object Object1, System.Object Object2)
```

## Parameters

- `Object1` (System.Object): Object
- `Object2` (System.Object): Object

## Return Value

Object equality as defined by swObjectEquality

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Compare Selected Objects and Their Persistent Reference IDs (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Compare_Selected_Objects_and_Their_Persistent_Reference_IDs_Example_VBNET.htm)
- [Compare Selected Objects and Their Persistent Reference IDs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Compare_Selected_Objects_and_Their_Persistent_Reference_IDs_Example_VB.htm)
- [Compare Selected Objects and Their Persistent Reference IDs (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Compare_Selected_Objects_and_Their_Persistent_Reference_IDs_Example_CSharp.htm)

## See Also

- `IModelDocExtension.IsSamePersistentID`
