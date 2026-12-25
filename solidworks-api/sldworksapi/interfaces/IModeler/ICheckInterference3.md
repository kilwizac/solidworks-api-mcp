---
type: method
interface: IModeler
member: ICheckInterference3
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents]
---

# IModeler.ICheckInterference3

Checks the interference among the specified bodies.

## Signature

```csharp
System.Boolean ICheckInterference3(out Face2 Body1InterferedFaceArray, out Face2 Body2InterferedFaceArray, out Body2 IntersectedBodyArray)
```

## Parameters

- `Body1InterferedFaceArray` (Face2): Array of faces that have interfered from the first body with the second body
- `Body2InterferedFaceArray` (Face2): Array of faces that interfered from the second body with the first body
- `IntersectedBodyArray` (Body2): Array of interfering bodies

## Return Value

True if a clash occurred, false if not

## Remarks

Before calling this method, call IModeler::ICheckInterferenceCount3 to allocate memory for the arrays returned from this method.

## Availability

SOLIDWORKS 2009 SP0 and later

## See Also

- `IAssemblyDoc.IToolsCheckInterference3`
- `IAssemblyDoc.ToolsCheckInterference2`
- `IModeler.CheckInterference3`
- `IModeler.ICheckInterferenceCount3`
