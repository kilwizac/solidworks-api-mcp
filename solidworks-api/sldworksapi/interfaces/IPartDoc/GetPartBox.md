---
type: method
interface: IPartDoc
member: GetPartBox
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, parts, ui]
---

# IPartDoc.GetPartBox

Gets the box enclosing the part.

## Signature

```csharp
System.Object GetPartBox(System.Boolean NoConversion)
```

## Parameters

- `NoConversion` (System.Boolean): Convert to user units or not; true retains system units, false changes to user units

## Return Value

Array of 6 doubles containing the 2 diagonal points that bound the part

## Remarks

The values returned are approximate and should not be used for comparison or calculation purposes. Furthermore, the bounding box may vary after rebuilding the model.

The X,Y,Z points returned are the lower- and upper-diagonal corners that bound the part with the box sides parallel to the X, Y and Z axes. The box dimensions returned enclose the part and usually close to the minimum possible size, but this is not guaranteed.

## Examples

- [Get Part Bounding Box (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Part_Bounding_Box_Example_VB.htm)

## See Also

- `IModelDocExtension.GetVisibleBox`
- `IModelDocExtension.RemoveVisibleBox`
- `IModelDocExtension.SetVisibleBox`
- `IComponent2.GetBox`
