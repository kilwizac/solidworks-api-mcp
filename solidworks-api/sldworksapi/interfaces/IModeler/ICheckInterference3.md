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
System.Boolean ICheckInterference3(ref Face2 Body1InterferedFaceArray, ref Face2 Body2InterferedFaceArray, ref Body2 IntersectedBodyArray)
```

The help page gives `Body1InterferedFaceArray`, `Body2InterferedFaceArray` and `IntersectedBodyArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Body1InterferedFaceArray` (Face2): Array of faces that have interfered from the first body with the second body
- `Body2InterferedFaceArray` (Face2): Array of faces that interfered from the second body with the first body
- `IntersectedBodyArray` (Body2): Array of interfering bodies

## Return Value

True if a clash occurred, false if not

## Remarks

Before calling this method, call IModeler::ICheckInterferenceCount3 to allocate memory for the arrays returned from this method.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IAssemblyDoc.IToolsCheckInterference3`
- `IAssemblyDoc.ToolsCheckInterference2`
- `IModeler.CheckInterference3`
- `IModeler.ICheckInterferenceCount3`
