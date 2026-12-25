---
type: method
interface: IModelDoc2
member: GetSceneExtProperty
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetSceneExtProperty

Gets a float, string, or integer value stored for the scene.

## Signature

```csharp
System.Object GetSceneExtProperty(System.Int32 PropertyId)
```

## Parameters

- `PropertyId` (System.Int32): ID of the property extension

## Return Value

Value stored for the scene extension property

## Remarks

The type returned is based on the how the data was placed. See IModelDoc2::AddSceneExtProperty for deatails.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.ResetSceneExtProperty`
