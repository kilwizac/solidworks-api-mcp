---
type: method
interface: IModelDoc2
member: SetInferenceMode
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.SetInferenceMode

Obsolete. Superseded by SketchManager::InferenceMode.

## Signature

```csharp
void SetInferenceMode(System.Boolean InferenceMode)
```

## Parameters

- `InferenceMode` (System.Boolean): True to enable sketch inference mode, false to disable it

## Remarks

| Setting inference mode to... | Allows... |
|---|---|
| True | Inferencing during sketch operations, subject to other settings that may disable inferencing such as IModelDoc2::AutoInferToggle, IModelDoc2::SetAddToDB, and IDrawingDoc::StartDrawing. |
| false | Faster sketching without inferencing, similar to IModelDoc2::SetAddToDB, except that using this method does not disable undo operations. |

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.GetInferenceMode`
